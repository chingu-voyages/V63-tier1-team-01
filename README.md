# EventPulse

EventPulse is a web app for running an event from the front door. An organizer sets up the event, checks attendees in as they arrive, and then sees how the turnout compared with the plan.

It is the Tier 1 project of Team 01 in [Chingu](https://www.chingu.io/) Voyage 63, built with plain HTML, CSS and JavaScript.

- **Live site:** not published yet. Once GitHub Pages is turned on for this repo, it should be at `https://chingu-voyages.github.io/V63-tier1-team-01/`.
- **Design:** [EventPulse screens on Canva](https://www.canva.com/design/DAHatLBxbvY/s1I-h1a5ImKS4gwUxoH7vw/edit)

## MVP features

These are the features planned for the MVP. The table in the next section shows what is built so far.

- **Event setup:** save the event's name, date, time, location, expected attendance and description.
- **Attendee list:** add attendees with their role. Each one gets a registration ID such as `REG-1004`.
- **Search:** filter the list by name or registration ID as you type.
- **Check-in without duplicates:** once an attendee is checked in, their check-in button locks so they can't be counted twice.
- **One-click undo:** reverse a check-in made by mistake.
- **Results:** expected attendance, registrations, check-ins, turnout rate and estimated revenue, with a progress bar towards the attendance target. Turnout is check-ins divided by registrations, and revenue is check-ins multiplied by the ticket price.
- **Post-event report:** three short summaries covering turnout against the target, the mix of attendee roles, and revenue with a recommendation. The plan is to write them with the Gemini API and to fall back to a built-in summary when no API key is set.

## Pages and progress

| Page | Files | Status on `main` |
| --- | --- | --- |
| Home | `index.html`, `css/home.css` | Done |
| Event & Check-in | `event.html`, `css/event.css` | Layout in review in [#39](https://github.com/chingu-voyages/V63-tier1-team-01/pull/39). Interactivity is tracked in [#41](https://github.com/chingu-voyages/V63-tier1-team-01/issues/41). |
| Results | `results.html`, `css/results.css` | Layout done, showing sample numbers. Live data is tracked in [#40](https://github.com/chingu-voyages/V63-tier1-team-01/issues/40) and [#42](https://github.com/chingu-voyages/V63-tier1-team-01/issues/42). |

Styles shared by every page (theme colours, navbar, footer, buttons and cards) are in `css/global.css`, which each page loads before its own stylesheet.

## Tech stack

- HTML5
- Vanilla CSS, with custom properties for the theme and Flexbox and Grid for layout
- Vanilla JavaScript, with no framework and no build step
- The browser's `localStorage` for saving event and attendee data. There is no server, so data stays in the browser it was entered in.

The JavaScript and `localStorage` parts are not on `main` yet. They are being added in the issues linked above.

## Run it locally

Clone the repo, then serve the folder with any static file server:

```bash
git clone https://github.com/chingu-voyages/V63-tier1-team-01.git
cd V63-tier1-team-01
python -m http.server 8000
```

Then open <http://localhost:8000>. The Live Server extension for VS Code works too.

Opening `index.html` straight from disk also shows the pages, but browsers may not share saved data between pages opened that way. Use a server once you work on check-in or results.

## Team documents

- [Team decision log](./docs/team_decision_log.md)
- [Team project ideas](./docs/team_project_ideas.md)
- Meeting agenda templates: [Voyage kickoff](./docs/meeting-voyage_kickoff.pdf), [Vision and feature planning](./docs/meeting-vision_and_feature_planning.pdf), [Sprint planning](./docs/meeting-sprint_planning.pdf), [Sprint review](./docs/meeting-sprint_preview.pdf), [Sprint retrospective](./docs/meeting-sprint_retrospective.pdf)

## Our Team

<!-- Add yourself in this format:
- Your name: [GitHub](https://github.com/your-username) / [LinkedIn](https://linkedin.com/in/your-profile)
-->

- Abdallh Al-Mohamad: [GitHub](https://github.com/abdallhmh99) / [LinkedIn](https://www.linkedin.com/in/abdullah-al-mohammed-68147b3bb/)
- pedro-silva11911: [GitHub](https://github.com/pedro-silva11911)
