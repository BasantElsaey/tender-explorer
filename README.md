# Tender Explorer

A small Next.js app for browsing fictional government tenders, filtering them, and saving the ones a company wants to bid on.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The home page redirects to `/tenders`.

## What it does

- `GET /api/tenders` serves `data/tenders.json`. The page fetches that route and does not import the JSON.
- Search matches the title in the current language. Category, status, and region filters combine. Deadline sort is soonest or latest. The list shows 10 tenders per page.
- The search, filters, sort, and page live in the URL, so a result can be shared or reloaded.
- Save and unsave keep the tender ids in `localStorage`.
- Arabic is the default. The language switch stores the choice and sets `dir` on the document, so the whole layout mirrors, not only the text.
- Every interface string is in `messages/ar.json` and `messages/en.json`. Dates, currency, and counts use `ar-EG` or `en-US`.
- The category chart counts the tenders that match the current search and filters, before pagination.

## Libraries

- **Tailwind CSS.** Styling stays next to the markup, and logical properties such as `padding-inline` and `inset-inline` mirror in RTL without a second stylesheet.
- **No i18n library.** Two JSON files and `getTranslations` are enough for Arabic and English, and the strings stay typed.
- **No chart library.** The page needs one bar chart. An HTML list with a proportional bar is easier to read, works at 360px, and mirrors with the page direction.

## Project structure

- `app/` — routes, including the tenders page and the API route
- `components/tenders/` — the list UI
- `components/language/` — language context and the switcher
- `hooks/` — saved tenders and the URL query
- `lib/` — fetching, translations, formatting, and the filter, sort, and page rules
- `messages/` — Arabic and English copy
- `types/` — shared tender types
- `data/` — the mock dataset, read only by the API route

## Assumptions

- Saved tenders and the chosen language belong in `localStorage`, not the URL. The language is applied after the page loads so the server render stays on the Arabic default and does not mismatch the client.
- The chart follows the filtered list, not the current page of 10.
- Category bars stay in a fixed order, including categories with a count of zero, so the chart does not jump while filtering.
- `ar-EG` is the Arabic locale for dates, currency, and plural rules.

## Not finished

The brief's requirements are implemented. Automated tests are not included.

## With more time

- Test the query parser, filters, sort, and pagination.
- Add a view that shows only saved tenders.
- Store the language in a cookie so the first server render can match the saved choice and avoid the short Arabic flash.
- Move filtering to the API if the dataset grows past a few hundred rows.

## Hours

Replace this with your own estimate before you submit. This scope is about one to two focused days.
