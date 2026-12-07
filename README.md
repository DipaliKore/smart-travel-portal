# Smart Travel & Tourism Portal

A React frontend project that helps users explore travel destinations, compare tour packages, save favorite places, and submit a sample travel inquiry.

> **Project scope:** This is a frontend demonstration. Destination and package information comes from local JSON/mock data. There is no backend, database, authentication, payment processing, or server-side inquiry submission.

## Features by internship day

- **Day 21:** React + Vite setup, header, footer, and home page.
- **Day 22:** Reusable destination and package components with local data.
- **Day 23:** Destination search and category, region, and budget filters.
- **Day 24:** Inquiry form with required-field and email validation.
- **Day 25:** React Router navigation and 404 page.
- **Day 26:** Destination detail pages with attractions, best time, budget, and travel information.
- **Day 27:** Destination and package data organized in local JSON files.
- **Day 28:** Package price/duration filters, sorting, and details.
- **Day 29:** Add/remove favorites, Favorites page, empty state, and browser LocalStorage persistence.
- **Day 30:** Home page hero, category cards, featured destinations, popular packages, and summary cards.
- **Day 31:** Responsive layouts for desktop, tablet, and mobile using CSS Grid, Flexbox, and media queries.
- **Day 32:** Consistent UI styling, hover/focus states, form feedback styles, image/card alignment, and reduced-motion support.
- **Day 33:** Manual frontend testing checklist, bug checks, route checks, form/search/filter/favorites testing, and LocalStorage verification. See [`docs/TESTING_CHECKLIST.md`](docs/TESTING_CHECKLIST.md).
- **Day 34:** Project documentation, setup instructions, feature/technology details, screenshot guidance, and GitHub upload instructions.

## Technologies used

- React 18
- JavaScript (ES modules)
- Vite
- React Router DOM
- HTML5 and CSS3
- Local JSON data
- Browser LocalStorage

## Project structure

```text
smart-travel-portal/
├── public/
├── screenshots/             # Add your own browser screenshots here
├── docs/
│   └── TESTING_CHECKLIST.md
├── src/
│   ├── components/          # Header, Footer, cards, reusable lists
│   ├── data/                # destinations.json and packages.json
│   ├── pages/               # Home, Destinations, Packages, Favorites, etc.
│   ├── App.jsx              # Routes and shared favorites state
│   ├── main.jsx             # React entry point
│   └── index.css            # Global and responsive styling
├── index.html
├── package.json
└── README.md
```

## Requirements

- Node.js (LTS recommended)
- npm
- VS Code or another code editor
- Internet connection for externally hosted destination images (the app data itself is local)

## Install and run locally

1. Download and extract the project ZIP.
2. Open the `smart-travel-portal` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the localhost URL printed in the terminal (usually `http://localhost:5173`).

## Production build check

Run:

```bash
npm run build
```

Vite creates the production build in the `dist/` folder. To preview it locally:

```bash
npm run preview
```

## Data files

- `src/data/destinations.json` contains destination records.
- `src/data/packages.json` contains tour package records.

To add records, follow the existing object structure and keep each `id` unique. The UI reads these local files; changing them does not require a backend.

## Favorites and LocalStorage

Favorite destination IDs are stored in the browser under the key `travelFavorites`. The app reads this key when it starts and updates it when the favorites list changes. Favorites are specific to the current browser/device and are not synced to an account or another device.

To inspect it in Chrome: open DevTools → **Application** → **Local Storage** → your localhost origin → `travelFavorites`.

## Manual testing

Follow [`docs/TESTING_CHECKLIST.md`](docs/TESTING_CHECKLIST.md). Test the pages, navigation, search, filters, package sorting, favorites, inquiry validation, invalid routes, LocalStorage persistence, and responsive layouts. Record actual results; do not mark a test as passed until you have run it in the browser.

## Screenshots

Capture screenshots from your running application and save them in the `screenshots/` folder. Suggested screenshots:

1. `home-page.png`
2. `destinations-page.png`
3. `destination-details.png`
4. `packages-page.png`
5. `favorites-page.png`
6. `contact-form.png`
7. `mobile-view.png`

Only add screenshots of the real running project. The folder is included as a placeholder until you capture them.

## Upload this project to GitHub

1. Create a new empty repository on GitHub, for example `smart-travel-tourism-portal`.
2. Open the extracted project folder in VS Code.
3. Open the terminal in the project root and run:

   ```bash
   git init
   git add .
   git commit -m "Complete Smart Travel and Tourism Portal"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/smart-travel-tourism-portal.git
   git push -u origin main
   ```

4. Replace `YOUR-USERNAME` with your GitHub username and use the repository URL shown by GitHub.
5. Refresh the GitHub repository and check that the source files and README are visible.

Do not upload `node_modules/` or private credentials. If Git reports that a remote already exists, check it with `git remote -v` before changing it.

## Limitations

- No backend or database is connected.
- Inquiry form submission displays frontend success feedback only; it does not send an email or save an inquiry on a server.
- LocalStorage data is stored only in the browser used to run the app.
- Destination images may require an internet connection.
