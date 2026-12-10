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

## Board portal and live events
- `board.html` is the board sign in page. It talks to the club system in the club Google account. Nothing private is stored in this repo.
- `data/feed.js` asks that system for confirmed public events. While the system is still in test it sends nothing, and the events in `data/site.js` show as before.
- Once the system is live, portal events are added to the list in `data/site.js` and update by themselves in about five minutes. If the same event is in both, the portal copy wins.
- When an admin switches the portal's System page to Portal only, upcoming events come only from the portal. Past events are always the portal list plus the older ones in `data/site.js`.
- If the address of the club system ever changes, update it in both `board.html` and `data/feed.js`.
Push to `main` and the site redeploys.
