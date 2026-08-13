# Weatherboard

A vanilla JavaScript weather app styled like a mechanical split-flap
departure board. No bundler, no npm — just an HTML file linking directly
to plain CSS and native ES modules, per the assignment.

## Setup

1. Get a free API key from [Visual Crossing Weather](https://www.visualcrossing.com/weather-api).
2. Open `js/config.js` and replace `YOUR_API_KEY_HERE` with your key.
3. Because this uses native ES modules (`<script type="module">` and
   dynamic `import()`), it must be served over `http://`, not opened
   directly as a `file://` URL. Any static server works, e.g.:
   ```bash
   npx serve .
   # or
   python3 -m http.server 8080
   ```
4. Open the printed local URL in your browser.

## Structure

```
index.html            blank-slate HTML shell, links css/styles.css and
                        js/main.js (as a module)
css/styles.css          all styling
js/
  config.js             API key (see Setup above)
  api.js                fetchWeatherData(location) — hits the Visual
                          Crossing API and returns the raw JSON
  processData.js        processWeatherData(rawData) — trims the raw
                          response down to only the fields the UI uses
  ui.js                  all DOM rendering: loading state, error state,
                          rendering current conditions + forecast,
                          the °F/°C toggle
  main.js                entry point: wires the form, calls the API,
                          processes the response, and renders it
  icons/                 one small hand-drawn SVG module per weather
                          condition (clear-day.js, rain.js, snow.js,
                          etc.). ui.js loads these with a dynamic
                          `import()` based on the icon the API returns,
                          instead of importing all of them up front.
```

## Notes on the unit toggle

The app always requests Fahrenheit from the API. Switching the °F/°C
toggle doesn't refetch — `ui.js` converts the already-fetched Fahrenheit
values to Celsius on the fly, so toggling is instant and doesn't burn
extra API calls.

## Notes on the API key

This is a client-only app with no backend, so the key in `config.js`
ships in the page source once deployed — anyone can see it in the
browser's dev tools or view-source. That's an accepted trade-off for a
learning project. A production app would proxy requests through a small
backend so the real key never reaches the browser.

## Deploying to GitHub Pages

Since there's no build step, you can point GitHub Pages straight at the
repo root:

1. Push this project to a GitHub repository.
2. In the repo's **Settings → Pages**, set the source branch to `main`
   (root folder).
3. Your site will be live at `https://<username>.github.io/<repo-name>/`.
