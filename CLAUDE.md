# Oh F*ck, Now What? (podcast site)

Website for the podcast "Oh F*ck, Now What?" with Kara Wolters, about navigating major life transitions. Produced by Ray Wolters / KWB Media.

## How it's built
- Plain static site: `index.html`, styles in `css/style.css`.
- Scripts the page actually loads: `js/videos.js`, `js/main.js`, `js/basketball.js`.
- **Heads up:** there are also `main.js` and `videos.js` in the repo root. `index.html` does not load them. Edit the copies in `js/`. Ask Ray before deleting the root ones.
- Images in `images/`.

## Episodes
Episode videos are listed in `js/videos.js`. Add new episodes there.
- Ep. 1: Kelly Schumacher
- Ep. 2: Ruthie Bolton
- Ep. 3: Steve Emt
- Ep. 4: Rachael Sporn (premieres Thu Dec 10 2026, 3:30 PM ET)
- Ep. 5: Kerry Waller / Courtside Coffee Catch-up crossover (premieres Thu Dec 17 2026, 3:00 PM ET)
- Scheduled episodes: give the entry `premiere` (ISO time) + `thumbnail`. Until then the card shows the thumbnail with a gold "Premieres …" badge instead of the private YouTube player, then swaps itself to the player (on page load after that time).

## Hosting
Ray keeps hosting lean across his sites (he's at his Vercel plan limit). Don't add hosting services or large media files to the repo. Embed video from YouTube rather than committing it.

## Standing order: keep this file current (Ray asked for this permanently)
- Whenever you commit work in this repo, update the "Current state / where we left off" section below **in the same commit**: what changed, what's half-done, what's next. Don't wait to be asked.
- If anything above goes stale (new page, new game, hosting change, new gotcha), fix it in that commit too.
- Keep the "where we left off" section to the last few sessions; trim older lines so the file stays short.
- Ray works on two computers. At the start of a session, `git pull` before touching anything; push when done.

## Current state / where we left off
- 2026-12-16: added Ep. 5 Kerry Waller / Courtside Coffee Catch-up crossover (youtu.be/go-ddX5IBBQ) to the top of `js/videos.js` with premiere 2026-12-17 3:00 PM ET and thumbnail `images/ep5-courtside-coffee-catch-up.jpg` (1280x720). Nothing half-done; link was still private when added, so confirm the video is public at 3:00 PM.
- 2026-12-10: added Ep. 4 Rachael Sporn (youtu.be/ZeL_ROPugv8) to the top of `js/videos.js` with premiere 2026-12-10 3:30 PM ET and thumbnail `images/ep4-rachael-sporn.jpg` (resized to 1280x720 to keep the repo lean). Nothing half-done.
- 2026-12-02: added Ep. 3 Steve Emt (youtu.be/05duCIUsyaU) to the top of `js/videos.js` with premiere support (new `premiere`/`thumbnail` fields in `js/main.js`, badge style in `css/style.css`, thumbnail `images/ep3-steve-emt.jpg`). Nothing half-done; the `premiere` line can be left in after release, it's ignored once the time passes.
- Earlier: added full episodes 1 and 2.
