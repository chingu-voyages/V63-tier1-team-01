(function (global) {
  const EVENT_KEY = "eventpulse_event";
  const ATTENDEES_KEY = "eventpulse_attendees";
  const AI_REPORT_KEY = "eventpulse_ai_report";

  const DEFAULT_EVENT = {
    name: "Global Tech Summit 2026",
    date: "2026-11-20",
    time: "10:00 AM",
    location: "Hall B, Convention Center",
    expectedAttendance: 100,
    ticketPrice: 50,
    description: "Annual technology and product engineering summit."
  };

  const DEFAULT_ATTENDEES = [
    { id: "REG-1001", fullName: "Abdullah Al-Mohammad", role: "Software Engineer", checkedIn: true, checkedInAt: "2026-11-20T09:15:00Z" },
    { id: "REG-1002", fullName: "Layla Al-Harbi", role: "Product Manager", checkedIn: true, checkedInAt: "2026-11-20T09:22:00Z" },
    { id: "REG-1003", fullName: "Nadia Mansour", role: "Data Analyst", checkedIn: false, checkedInAt: null },
    { id: "REG-1004", fullName: "Omar Hassan", role: "Software Engineer", checkedIn: true, checkedInAt: "2026-11-20T09:35:00Z" },
    { id: "REG-1005", fullName: "Sara Khalid", role: "Software Engineer", checkedIn: false, checkedInAt: null }
  ];

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) {
        return fallback;
      }
      const parsed = JSON.parse(raw);
      return parsed !== null && typeof parsed === "object" ? parsed : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) {
      return false;
    }
  }

  function getEventData() {
    const saved = readJson(EVENT_KEY, null);
    if (!saved) {
      writeJson(EVENT_KEY, DEFAULT_EVENT);
      return Object.assign({}, DEFAULT_EVENT);
    }
    return Object.assign({}, DEFAULT_EVENT, saved);
  }

  function saveEventData(eventData) {
    const merged = Object.assign({}, getEventData(), eventData);
    writeJson(EVENT_KEY, merged);
    return merged;
  }

  function getAttendees() {
    const saved = readJson(ATTENDEES_KEY, null);
    if (!Array.isArray(saved)) {
      const copy = DEFAULT_ATTENDEES.map((item) => Object.assign({}, item));
      writeJson(ATTENDEES_KEY, copy);
      return copy;
    }
    return saved;
  }

  function saveAttendees(attendees) {
    const list = Array.isArray(attendees) ? attendees : [];
    writeJson(ATTENDEES_KEY, list);
    return list;
  }

  function getAiReport() {
    return readJson(AI_REPORT_KEY, null);
  }

  function saveAiReport(report) {
    writeJson(AI_REPORT_KEY, report);
    return report;
  }

  function resetDemoData() {
    const eventCopy = Object.assign({}, DEFAULT_EVENT);
    const attendeesCopy = DEFAULT_ATTENDEES.map((item) => Object.assign({}, item));
    writeJson(EVENT_KEY, eventCopy);
    writeJson(ATTENDEES_KEY, attendeesCopy);
    localStorage.removeItem(AI_REPORT_KEY);
    return { event: eventCopy, attendees: attendeesCopy };
  }

  global.EventPulseStorage = {
    getEventData,
    saveEventData,
    getAttendees,
    saveAttendees,
    getAiReport,
    saveAiReport,
    resetDemoData
  };
})(window);
