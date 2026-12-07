# Day 33 — Frontend Testing & Bug Fixing

Use this checklist while running the app with `npm run dev`. Mark a test **Pass** only after checking it in the browser. If something fails, record the issue and the fix.

| # | Test area | Steps | Expected result | Actual result |
|---|---|---|---|---|
| 1 | Home route | Open `/` | Home page loads without a blank screen | Not tested yet |
| 2 | Navigation | Click each header link | Correct page opens | Not tested yet |
| 3 | Destination list | Open `/destinations` | Destination cards appear | Not tested yet |
| 4 | Search | Search for a known destination name | Matching destination appears | Not tested yet |
| 5 | Filters | Change category, region, and budget filters | Results match selected filters | Not tested yet |
| 6 | Destination details | Click View Details | Correct destination details appear | Not tested yet |
| 7 | Invalid destination | Open `/destinations/999999` | Destination Not Found message appears | Not tested yet |
| 8 | Packages | Open `/packages`; try price/duration filters and sorting | Package results update correctly | Not tested yet |
| 9 | Favorites add | Add one destination to favorites | Favorite count/list updates | Not tested yet |
| 10 | Favorites persistence | Refresh the browser | Saved favorite remains | Not tested yet |
| 11 | Favorites remove | Remove a saved destination | It disappears from Favorites | Not tested yet |
| 12 | Empty state | Remove all favorites | Empty-state message appears | Not tested yet |
| 13 | LocalStorage | DevTools → Application → Local Storage | `travelFavorites` contains a JSON array | Not tested yet |
| 14 | Form required fields | Submit inquiry form empty | Required-field messages appear | Not tested yet |
| 15 | Form email | Enter invalid email and submit | Email validation message appears | Not tested yet |
| 16 | Form success | Complete required fields with valid values | Success message appears | Not tested yet |
| 17 | Unknown page | Open `/this-page-does-not-exist` | 404 page appears | Not tested yet |
| 18 | Responsive desktop | Test a wide browser window | Layout is readable and aligned | Not tested yet |
| 19 | Responsive tablet | Use DevTools device toolbar/tablet width | Cards and navigation fit | Not tested yet |
| 20 | Responsive mobile | Use DevTools device toolbar/mobile width | No major horizontal overflow; content is readable | Not tested yet |
| 21 | Console | Open DevTools → Console and navigate the app | No unexpected red errors | Not tested yet |
| 22 | Production build | Run `npm run build` | Vite completes and creates `dist/` | Not tested yet |

## Bug log

| Date | Page/feature | Problem found | Fix applied | Retest result |
|---|---|---|---|---|
| — | — | No browser test results recorded yet | — | Pending |

## Notes

- The app uses local JSON/mock data and has no backend.
- The inquiry form is a frontend demonstration; success feedback does not mean data was sent to a server.
- Browser LocalStorage can be unavailable in restricted/private environments. The app should continue to render, but persistence may not work there.
