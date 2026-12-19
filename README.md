# TTH — Tamil To Hindi website

A responsive, static HTML/CSS/JavaScript starter website.

## Files
- `index.html` — page structure and three sections (Home, Search, Latest Reels)
- `style.css` — responsive white + green design
- `script.js` — dictionary search, suggestions, sample words and reel cards

## Run locally
Open `index.html` in a browser. No build step or framework is required.

## Add dictionary words
Edit the `WORDS` array near the top of `script.js`:
```js
{ tamil: "வணக்கம்", pronunciation: "Vanakkam", hindi: "नमस्ते", category: "Greetings", popular: 1 }
```
Search currently matches Tamil text, Hindi meaning, English pronunciation and category. The included dictionary is a small starter sample; expand it with verified translations.

## Add your reels
Edit the `REELS` array in `script.js` and put your Instagram Reel or YouTube Shorts URL in `url`. The reel cards will then show a Watch reel link.

## Publish on Cloudflare Pages
1. Upload these files to a GitHub repository (keep `index.html`, `style.css`, and `script.js` in the project root).
2. In Cloudflare Pages, connect the repository.
3. Choose **None** for framework preset, leave build command empty, and set build output directory to `/` (or `.` if the dashboard asks for a relative folder).
4. Deploy, then connect `tamiltohindi.bond` in the Pages custom-domain settings.

## Important next step
This is a front-end demo. It does not yet have a server/database, live search analytics, user-submitted words, or automatic Instagram feed integration. Those need a backend or a supported API/embedding setup.
