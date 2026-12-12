# styles

Shared style sheets, referenced by apps (web + MAUI) — not copied.

| File | What |
|---|---|
| [themeEarthDark.json](themeEarthDark.json) | **Colors.** Defines every `var(--*)` used below. Dark + earth tone. |
| [stylApp.json](stylApp.json) · [stylHeader.json](stylHeader.json) · [stylSidebar.json](stylSidebar.json) · [stylDashboard.json](stylDashboard.json) · [stylPlaceholder.json](stylPlaceholder.json) | Layout styles, using the theme's variables. |
| [monolith/](monolith/) | Older per-page CSS. |

**Pattern (all settings):** app ships a default → fetches this repo's version just-in-time → re-checks periodically.
Raw URL used by apps: `https://raw.githubusercontent.com/TerranAstra/ePaper/main/styles/themeEarthDark.json`
