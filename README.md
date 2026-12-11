# CineScope

A movie discovery website built with plain HTML, CSS and JavaScript. No build step, no backend, no external APIs.

**All titles, cast names, synopses and ratings are fictional demo data.**

## Features

- Home page with a featured movie, editors' picks, trending titles and popular genres
- Catalogue of 20 sample titles with generated poster art
- Search by title, filter by genre, sort by rating, release year or title
- Movie details page with poster, synopsis, cast, runtime and genres
- Personal watchlist saved in `localStorage` (no login)
- Separate Explore and Watchlist sections
- Loading, empty watchlist and no-results states
- Responsive layout for desktop and mobile

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# visit http://localhost:8000
```

## Deploy

**GitHub Pages**

1. Push these files to the root of a repository's `main` branch.
2. Go to **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
3. The site goes live at `https://<username>.github.io/<repository>/`.

**Netlify**

- Drag the folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or import the repository and leave the build command empty with the publish directory set to `/`.

## Customize

- Edit `data.js` to change titles, genres, ratings and synopses.
- To use real poster images, add `p: 'https://your-image-url.jpg'` to a movie. If an image fails to load, the generated poster is shown instead.
- The watchlist is stored under the `cinescope.watchlist` key in your browser.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell and navigation |
| `styles.css` | Styles and responsive layout |
| `data.js` | Sample movie data |
| `app.js` | Routing, views, search, filters and watchlist |
