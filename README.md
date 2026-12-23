# Kawser Ahamad · Developer portfolio

[Live portfolio](https://portfolio-k-five.vercel.app/) · [Projects](https://portfolio-k-five.vercel.app/projects) · [Engineering notes](https://portfolio-k-five.vercel.app/notes) · [Contact](https://portfolio-k-five.vercel.app/contact)

I built this Next.js site to show how I approach software problems. The case studies cover team contributions in Unity-Grid, reservation logic in EventSphere and message delivery in CampusChat.

[![Checks](https://github.com/kawser0x/Portfolio/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/kawser0x/Portfolio/actions/workflows/checks.yml)

## Explore the case studies

| [Unity-Grid](https://portfolio-k-five.vercel.app/projects/unity-grid) | [EventSphere](https://portfolio-k-five.vercel.app/projects/eventsphere) |
| --- | --- |
| ![Unity-Grid campus network](public/unity-grid.png) | ![EventSphere marketplace](public/eventsphere.png) |
| How do you load a directory without sending every photo up front? | How do you handle tickets and venue reservations in the same booking flow? |

Try the [CampusChat simulation](https://portfolio-k-five.vercel.app/projects/campuschat) to follow a sample message from sender to recipient.

## How activity data reaches the page

```mermaid
flowchart TD
  Home[Homepage summary] --> Route[Next.js activity route]
  About[About page with charts] --> Route
  Route --> Repos[GitHub repositories]
  Route --> Calendar[GitHub contribution calendar]
  Route --> Contests[Codeforces submissions and ratings]
```

I cache each source independently in the [activity route](src/app/api/activity/route.js). A slow contest API can leave one card out of date while the other cards continue to refresh. Each server instance has its own cache, so a cold start can trigger another fetch. The [calendar helpers](src/submissions.js) group submissions by Bangladesh date before calculating daily totals and streaks.

## Run the checks

The [route tests](tests/route.test.mjs) exercise the activity endpoint with fixed GitHub and Codeforces responses. They check concurrent summary and detail requests, leap-day counts, stale data and retry recovery. The [calendar tests](tests/activity.test.mjs) cover midnight in Dhaka and missed days. The [SQL examples](public/examples/booking-inventory.test.mjs) exercise EventSphere inventory filters with SQLite. Run from the repository root with Node.js 24.

```sh
node --test tests/activity.test.mjs tests/route.test.mjs public/examples/booking-inventory.test.mjs
```

## Local development

Run `npm ci`, then `npm run dev`. Open [localhost:3000](http://localhost:3000).
Run `npm run lint -- --max-warnings=0` and `npm run build` before deploying.
Use `npm start` to preview a production build.

## Deployment

Set these values in the hosting environment or in an untracked `.env.local` for development.

- `SITE_URL` should contain the full public origin, including https, for absolute social preview URLs. The site falls back to the Vercel production hostname or localhost. Rebuild after changing it.
- Set `WEB3FORMS_ACCESS_KEY` to the public form key from Web3Forms. The browser submits directly to Web3Forms, so visitors can see this key. Never use a private API token here. Without a key the form opens a prefilled email draft. Restart the server after changing it.

## Updating content

- Edit `src/projects.js` for case studies, contribution links, diagrams and gallery images. The first three projects appear on the homepage. The CampusChat preview is an interactive simulation with sample data.
- The homepage uses `/api/activity?summary=1`. Detailed charts and the repository feed are on About. The engineering notes at `/notes` explain the EventSphere inventory filters.
- Edit `src/component/Links.jsx` to update the résumé, email or public profiles.
- The homepage and About page load `/api/activity` on visit and check again every ten minutes while visible. No token or scheduled job is required. The route reads the three most recently updated [public repositories](https://github.com/kawser0x?tab=repositories) via the GitHub REST API and the [Codeforces profile](https://codeforces.com/profile/kawser0x) via user.status and user.rating. The chart shows up to 30 recent contests. Totals cover all rated contests and unique accepted problems.
- The contribution calendar reads the [public GitHub calendar](https://github.com/users/kawser0x/contributions). It uses the daily counts from GitHub’s tooltips and the color levels from its calendar cells. Changes to GitHub’s markup may require updating the parser in `src/app/api/activity/route.js`.
- GitHub defaults to its rolling year. The year selector loads `/api/activity?year=YYYY` on demand from 2024 onward. Each calendar is cached separately and the current year ends at today's UTC date.
- The Codeforces heatmap counts all attempts by Bangladesh date, using the same submissions as the unique solved count. The default window includes today and the previous 364 days. Selecting a year recalculates active days and longest streak within that year. Color levels start at 1, 2, 4 and 8 submissions per day.
- Each server instance caches the three sources independently for ten minutes. Failed requests retry on demand after a minute. The UI labels stale data and uses a dated Codeforces snapshot if no successful response is available.
- Edit `src/component/Skills.jsx` to update the skills on the homepage and Skills page.
