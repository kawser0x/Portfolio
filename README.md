# Kawser Ahamad | Developer portfolio

A Next.js App Router site built with React, Tailwind CSS and React Icons. The homepage brings together the project case studies, skills, Codeforces activity, education and contact form. Each section is also available on its own route.

## Local development

Run `npm install`, then `npm run dev`. Open [localhost:3000](http://localhost:3000).
Run `npm run lint -- --max-warnings=0` and `npm run build` before deploying.
Use `npm start` to preview a production build.

## Deployment

Set these values in the hosting environment or in an untracked `.env.local` for development.

- `SITE_URL` should contain the full public origin, including https, for absolute social preview URLs. The site falls back to the Vercel production hostname or localhost. Rebuild after changing it.
- Set `WEB3FORMS_ACCESS_KEY` to the public form key from Web3Forms. The browser submits directly to Web3Forms, so visitors can see this key. Never use a private API token here. Without a key the form opens a prefilled email draft. Restart the server after changing it.

## Updating content

- Edit `src/projects.js` for case studies, contribution links, diagrams and gallery images. The first three projects appear on the homepage. The CampusChat preview is an interactive simulation with sample data.
- The homepage uses `/api/activity?summary=1`. Detailed charts and the repository feed are on About. The engineering notes at `/notes` explain the EventSphere inventory filters. Run `node --test public/examples/booking-inventory.test.mjs` with Node 22.13+ to check those queries against an in-memory SQLite fixture.
- Edit `src/component/Links.jsx` to update the résumé, email or public profiles.
- The homepage and About page load `/api/activity` on visit and check again every ten minutes while visible. No token or scheduled job is required. The route reads the three most recently updated [public repositories](https://github.com/kawser0x?tab=repositories) via the GitHub REST API and the [Codeforces profile](https://codeforces.com/profile/kawser0x) via user.status and user.rating. The chart shows up to 30 recent contests. Totals cover all rated contests and unique accepted problems.
- The contribution calendar reads the [public GitHub calendar](https://github.com/users/kawser0x/contributions). It uses the daily counts from GitHub’s tooltips and the color levels from its calendar cells. Changes to GitHub’s markup may require updating the parser in `src/app/api/activity/route.js`.
- GitHub defaults to its rolling year. The year selector loads `/api/activity?year=YYYY` on demand from 2024 onward. Each calendar is cached separately and the current year ends at today's UTC date.
- The Codeforces heatmap counts all attempts by Bangladesh date, using the same submissions as the unique solved count. The default window includes today and the previous 364 days. Selecting a year recalculates active days and longest streak within that year. Color levels start at 1, 2, 4 and 8 submissions per day.
- Each server instance caches the three sources independently for ten minutes. Failed requests retry on demand after a minute. The UI labels stale data and uses a dated Codeforces snapshot if no successful response is available.
- Edit `src/component/Skills.jsx` to update the skills on the homepage and Skills page.
