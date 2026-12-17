(function () {
  const storage = window.EventPulseStorage;
  if (!storage) {
    return;
  }

  function formatCurrency(amount) {
    return "$" + Number(amount || 0).toLocaleString("en-US");
  }

  function computeMetrics(eventData, attendees) {
    const expected = Math.max(Number(eventData.expectedAttendance) || 0, 1);
    const ticketPrice = Math.max(Number(eventData.ticketPrice) || 0, 0);
    const registered = attendees.length;
    const checkedIn = attendees.filter((person) => Boolean(person.checkedIn)).length;
    const noShows = Math.max(registered - checkedIn, 0);

    const registeredPct = Math.round((registered / expected) * 100);
    const turnoutPct = registered > 0 ? ((checkedIn / registered) * 100).toFixed(1) : "0.0";
    const goalPct = Math.min(Math.round((checkedIn / expected) * 100), 100);
    const revenue = checkedIn * ticketPrice;
    const lostRevenue = noShows * ticketPrice;

    return {
      expected,
      ticketPrice,
      registered,
      checkedIn,
      noShows,
      registeredPct,
      turnoutPct,
      goalPct,
      revenue,
      lostRevenue
    };
  }

  function buildRoleSummary(attendees) {
    if (attendees.length === 0) {
      return "No attendee role data recorded yet.";
    }

    const counts = {};
    attendees.forEach((person) => {
      const role = (person.role || "General Attendee").trim();
      counts[role] = (counts[role] || 0) + 1;
    });

    const parts = Object.keys(counts)
      .sort((a, b) => counts[b] - counts[a])
      .slice(0, 3)
      .map((role) => {
        const pct = Math.round((counts[role] / attendees.length) * 100);
        return pct + "% " + role;
      });

    return "Attendee roles show " + parts.join(", ") + ".";
  }

  function buildFallbackReport(eventData, attendees, metrics) {
    const scaleLabel =
      metrics.expected >= 150
        ? "Large-scale event."
        : metrics.expected >= 50
          ? "Mid-sized event."
          : "Focused boutique session.";

    const summary =
      "Achieved " +
      metrics.checkedIn +
      " actual check-ins against an expected target of " +
      metrics.expected +
      " (" +
      metrics.goalPct +
      "% capacity) and " +
      metrics.registered +
      " registrations (" +
      metrics.turnoutPct +
      "% show-up rate).";

    const demographics = scaleLabel + " " + buildRoleSummary(attendees);

    const recommendations =
      metrics.noShows > 0
        ? "Realized revenue reached " +
          formatCurrency(metrics.revenue) +
          " (" +
          formatCurrency(metrics.lostRevenue) +
          " missed from " +
          metrics.noShows +
          " registered no-shows). Sending a 24h reminder can lift turnout."
        : "Realized revenue reached " +
          formatCurrency(metrics.revenue) +
          " with 100% check-in completion across all registered attendees.";

    return {
      summary,
      demographics,
      recommendations,
      updatedAt: new Date().toISOString()
    };
  }

  function renderResults() {
    const eventData = storage.getEventData();
    const attendees = storage.getAttendees();
    const metrics = computeMetrics(eventData, attendees);

    const titleEl = document.querySelector(".results-title-group h1");
    const metaEl = document.querySelector(".event-meta");
    if (titleEl) {
      titleEl.textContent = eventData.name + " - Results";
    }
    if (metaEl) {
      metaEl.textContent = eventData.date + " at " + eventData.time + " \u00B7 " + eventData.location;
    }

    const kpiCards = document.querySelectorAll(".kpi-card");
    if (kpiCards.length >= 4) {
      kpiCards[0].querySelector(".kpi-value").textContent = String(metrics.expected);
      kpiCards[0].querySelector(".kpi-note").textContent = "Organizer Target Goal";

      kpiCards[1].querySelector(".kpi-value").textContent = String(metrics.registered);
      kpiCards[1].querySelector(".kpi-note").textContent = metrics.registeredPct + "% of Expected Target";

      kpiCards[2].querySelector(".kpi-value").textContent = String(metrics.checkedIn);
      kpiCards[2].querySelector(".kpi-note").textContent = metrics.turnoutPct + "% Turnout Rate";

      kpiCards[3].querySelector(".kpi-value").textContent = formatCurrency(metrics.revenue);
      kpiCards[3].querySelector(".kpi-note").textContent = "Based on " + formatCurrency(metrics.ticketPrice) + " / ticket";
    }

    const progressEl = document.getElementById("attendance-progress");
    const progressSummaryEl = document.querySelector(".progress-summary");
    if (progressEl) {
      progressEl.max = metrics.expected;
      progressEl.value = Math.min(metrics.checkedIn, metrics.expected);
    }
    if (progressSummaryEl) {
      progressSummaryEl.textContent =
        metrics.checkedIn + " / " + metrics.expected + " Checked In (" + metrics.goalPct + "% Goal Achieved)";
    }

    const report = storage.getAiReport() || buildFallbackReport(eventData, attendees, metrics);
    renderAiCards(report);
  }

  function renderAiCards(report) {
    const cards = document.querySelectorAll(".ai-card p");
    if (cards.length >= 3) {
      cards[0].textContent = report.summary;
      cards[1].textContent = report.demographics;
      cards[2].textContent = report.recommendations;
    }
  }

  function setupRefreshButton() {
    const refreshBtn = document.getElementById("refresh-ai-btn");
    const badgeEl = document.querySelector(".ai-badge");
    if (!refreshBtn) {
      return;
    }

    refreshBtn.addEventListener("click", function () {
      const labelSpan = refreshBtn.querySelector("span");
      refreshBtn.disabled = true;
      if (labelSpan) {
        labelSpan.textContent = "Generating...";
      }

      window.setTimeout(function () {
        const eventData = storage.getEventData();
        const attendees = storage.getAttendees();
        const metrics = computeMetrics(eventData, attendees);
        const freshReport = buildFallbackReport(eventData, attendees, metrics);

        storage.saveAiReport(freshReport);
        renderAiCards(freshReport);

        if (badgeEl) {
          badgeEl.textContent = "Updated just now";
        }
        if (labelSpan) {
          labelSpan.textContent = "Refresh Gemini AI";
        }
        refreshBtn.disabled = false;
      }, 350);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderResults();
    setupRefreshButton();
  });
})();
