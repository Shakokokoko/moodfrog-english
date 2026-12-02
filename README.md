# MoodFrog — first website version

A responsive single-page English-learning website prototype.

## Run locally
1. Download and unzip `moodfrog.zip`.
2. Open the `moodfrog` folder in Visual Studio Code.
3. Open `index.html` in a browser. Recommended: use the VS Code **Live Server** extension and click **Go Live**.

## Files
- `index.html` — page structure and content
- `style.css` — layout, responsive rules, dark/light themes
- `script.js` — mood selector, speech, journal, localStorage, flip cards

## Features in this prototype
- Sticky navigation with mobile menu
- Dark/light theme saved in localStorage
- Six mood categories with five vocabulary shades each (30 words)
- Browser text-to-speech pronunciation (English UK voice where available)
- Two-minute journal preview, custom reasons, save-to-history and PNG export
- Calendar-based journal history with entry editing and deletion
- Personal emotional dictionary for words, meanings and examples
- All 30 mood-wheel words available in the journal selector
- English date formatting
- Flip cards for Vibe Translator
- Six mood idioms

## Notes
- Journal entries, personal dictionary words and theme preference are stored locally in the visitor's browser; they are not sent to a server.
- PNG export uses html2canvas from a CDN, so it needs an internet connection.
- Google Fonts are loaded online; system fallback fonts are used if unavailable.
- The emoji mascot and emoji illustrations are temporary placeholders and can be replaced later.
- For GitHub Pages: upload the three site files (`index.html`, `style.css`, `script.js`) to the repository root, then enable Pages in repository Settings → Pages.


### Frog sound
The clickable frog in the header plays `frog_sound_denoised.wav`. Keep this audio file in the same folder as `index.html`, `style.css`, and `script.js`.
