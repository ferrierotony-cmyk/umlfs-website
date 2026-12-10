/* Live events from the board portal.

   The board keeps events in the portal (board.html). Once the portal is LIVE, every confirmed
   public event shows here by itself within about five minutes. Nobody edits this site for it.

   How it stays safe:
   - While the portal is still the TEST system it sends nothing, so the list in data/site.js is used as is.
   - If Google cannot be reached, the last good copy saved in this browser is used. If there is none, data/site.js.
   - Once live, portal events are added to the list in data/site.js. If the same event is in both, the portal copy wins, even if its date moved.
   - When an admin switches the portal's System page to "Portal only", upcoming events come only from the portal.
   - Past events are always the portal's plus the older ones in data/site.js.
   - Everything is treated as plain text. The page escapes it before showing it.
   Only public information ever comes through: title, date, times, place, attire, description, sign up link. */
(function () {
  var API = "https://script.google.com/macros/s/AKfycbzAM9nNPEBB_DKqVvUMWEx9PjC2Tt9lh3equHr0EHRYkqG_c5ndedg4LFxgL0UPoRQ9Sw/exec";
  var KEY = "umlfs_feed", AT = "umlfs_feed_at", S = window.SITE;
  if (!S || !Array.isArray(S.events)) return;
  var base = S.events.slice();
  function str(v, max) { return typeof v === "string" ? v.slice(0, max) : ""; }
  function hhmm(v) { return /^\d\d:\d\d$/.test(v || "") ? v : ""; }
  function words(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(function (w) { return w.length > 2; }); }
  function alike(a, b) { var x = words(a), y = words(b), n = 0; x.forEach(function (w) { if (y.indexOf(w) >= 0) n++; }); return x.length && y.length ? n / Math.min(x.length, y.length) : 0; }
  function today() { var t = new Date(); return t.getFullYear() + "-" + ("0" + (t.getMonth() + 1)).slice(-2) + "-" + ("0" + t.getDate()).slice(-2); }
  function merge(f) { // returns the list to show, or null to leave data/site.js alone
    if (!f || f.live !== true || !Array.isArray(f.events)) return null;
    var now = today(), ev = f.events.filter(function (e) { return e && typeof e.id === "string" && typeof e.title === "string" && e.title && /^\d{4}-\d\d-\d\d$/.test(e.date || ""); }).slice(0, 300).map(function (e) {
      var start = hhmm(e.start), reg = str(e.reg, 500);
      return { id: "p-" + e.id.replace(/[^A-Za-z0-9_-]/g, ""), title: str(e.title, 200), date: e.date, start: start, end: start ? hhmm(e.end) || start : "", cat: str(e.cat, 40) || "Other", loc: str(e.loc, 200), attire: str(e.attire, 200), details: str(e.details, 3000), reg: /^https:\/\/[^\s<>"']+$/.test(reg) ? reg : "", status: e.date >= now ? "upcoming" : "past" };
    });
    if (!ev.length) return null;
    var kept = base.filter(function (b) {
      if (b.date < now) return !ev.some(function (e) { return e.date === b.date && alike(e.title, b.title) >= 0.5; });
      return f.only !== true && !ev.some(function (e) { return alike(e.title, b.title) >= 0.5; }); // an upcoming event stays until the portal has it, or takes over
    });
    return kept.concat(ev);
  }
  function sig(text) { try { var m = merge(JSON.parse(text)); return m ? JSON.stringify(m) : ""; } catch (e) { return ""; } }
  var saved = "", t0 = Date.now();
  try { saved = localStorage.getItem(KEY) || ""; var m = merge(JSON.parse(saved)); if (m) { S.events = m; S.fromPortal = true; } } catch (e) {}
  // Ask the portal for the current list. Not more than every five minutes per browser, or hourly while it is still the test system.
  try {
    var last = JSON.parse(localStorage.getItem(AT) || "null");
    if (last && Date.now() - last.at < (last.live ? 5 : 60) * 60000) return;
  } catch (e) {}
  if (!window.fetch) return;
  fetch(API, { method: "POST", credentials: "omit", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ feed: "events" }) }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (text) {
    var f; try { f = JSON.parse(text); } catch (e) { return; }
    if (!f || typeof f.live !== "boolean" || !Array.isArray(f.events)) return;
    var changed = sig(text) !== sig(saved);
    try { localStorage.setItem(AT, JSON.stringify({ at: Date.now(), live: f.live })); localStorage.setItem(KEY, text); } catch (e) { return; }
    // Show the new list right away only if the visitor has just arrived. Otherwise it shows on the next visit.
    var again = 0; try { again = +sessionStorage.getItem("umlfs_feed_r") || 0; } catch (e) { return; }
    if (changed && Date.now() - t0 < 4000 && window.scrollY < 40 && Date.now() - again > 60000) { try { sessionStorage.setItem("umlfs_feed_r", String(Date.now())); } catch (e) { return; } location.reload(); }
  }).catch(function () {});
})();
