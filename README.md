# UMass Lowell Finance Society website

Live at https://umlfs.vercel.app

The old address umlfs.netlify.app is a manual upload and does not update from this repo.

Static site. No build step.

- `index.html` is the page and all of its code
- `data/site.js` holds the content: board, analysts, events, research, competitions
- `img/` holds the logo, event photos, headshots and brief covers

## Updating
Change `data/site.js` for content. Only public, approved information goes in it.
Events come from the Website Feed tab of the Ops Hub sheet.
Push to `main` and the site redeploys.
