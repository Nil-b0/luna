# LUNA — homepage starter

A responsive static homepage for a personal lunar science website.

## Files
- `index.html` — homepage structure and copy
- `css/style.css` — visual design and mobile layout
- `js/main.js` — homepage-only Clair de Lune play/pause control
- `assets/` — place your licensed audio recording here

## Preview
Open `index.html` in a browser. Internet access is needed for Google Fonts and the NASA-hosted Moon image.

## Publish on GitHub Pages
1. Sign in to GitHub and create a **new public repository** named `luna` (or another name you like).
2. Leave it empty when creating it (do not add a README, license or .gitignore, since this starter already includes a README).
3. Download and unzip this package on your computer.
4. Open the new repository on GitHub. Choose **Add file → Upload files**.
5. Upload the *contents* of the unzipped `luna-homepage` folder, not the folder itself. `index.html` must be visible at the top level of the repository.
6. Scroll down and click **Commit changes**.
7. Open the repository's **Settings → Pages**.
8. Under **Build and deployment**, choose **Deploy from a branch**.
9. Select branch **main** and folder **/(root)**, then click **Save**.
10. Wait a minute or two and refresh Settings → Pages. GitHub will show your live website URL.

For a project repository named `luna`, the usual URL format is:
`https://YOUR-GITHUB-USERNAME.github.io/luna/`

Replace `YOUR-GITHUB-USERNAME` with your actual GitHub username. The actual URL is shown by GitHub after deployment.

## Add Clair de Lune
The music player is ready, but no recording is bundled. Debussy's composition is public domain in France, but a specific recording may still be protected. Use a recording whose licence explicitly permits public website use.

Rename the licensed MP3 file to `clair-de-lune.mp3` and upload it into `assets/`. The button will play/pause and loop the recording. Browsers require a visitor click before audio can start.

## Images and attribution
The hero uses a NASA Scientific Visualization Studio Moon mosaic image URL. NASA's LRO Moon mosaic is made from 1,231 LRO Narrow Angle Camera images. Keep attribution visible and verify image terms for any additional assets you add.

NASA source: https://svs.gsfc.nasa.gov/5001
Moon mosaic information: https://science.nasa.gov/resource/moon-mosaic/

The three research cards are deliberately abstract placeholders, not scientific data products. Replace them with actual Diviner, LROC or GRAIL visualisations as your research develops, and credit each source.


## Add daily notes and musings
A separate `notes.html` page is included. To add an entry:
1. Open `notes.html` in your GitHub repository.
2. Click the pencil/edit icon.
3. Copy an existing `<article class="journal-entry"> ... </article>` block.
4. Paste it above the instructions section, and edit the date, title and paragraphs.
5. Commit the change. GitHub Pages republishes the site.

The homepage shows two sample entries and links to the full notebook. The floating “A poem, perhaps?” button opens a small drawer with original micro-poems. The “another little poem” button cycles through them; edit the `littlePoems` array in `js/main.js` to add or replace poems.

This is a static website: notes are added by editing and committing the file in GitHub, not by typing into a live public form. That keeps the site simple and avoids needing a database. Do not put private diary entries or sensitive information on a public repository.


## Count visitors and see their countries
LUNA is wired for **GoatCounter**, a lightweight, privacy-friendly analytics service. It can show page views, visitor counts, referrers, and country-level location statistics in a private dashboard. It does not store visitors' IP addresses or use tracking cookies, according to its privacy documentation. Country is an approximate location inferred from the visitor's network address, not their exact location.

1. Create a free hosted site at https://www.goatcounter.com/ and choose a site code (for example, `luna-moon-notes`).
2. In both `index.html` and `notes.html`, find `YOUR-SITE-CODE` in the GoatCounter script near the bottom of the file and replace it with your actual site code. For example, if your code is `luna-moon-notes`, the address becomes `https://luna-moon-notes.goatcounter.com/count`.
3. Commit both files to GitHub. Once the site is live, visits to the homepage and notes page will start appearing in your GoatCounter dashboard.
4. Open your GoatCounter site dashboard whenever you want to inspect the numbers and country breakdown.

The placeholder is intentional: analytics will not record visits until you replace it with your own site code. The dashboard is for you; no public visitor counter is displayed on LUNA. Analytics are approximate (some visitors block scripts, and country lookup is not exact).

GoatCounter documentation: https://www.goatcounter.com/help/privacy and https://www.goatcounter.com/help/export

## Diane portrait

Place your image in `assets/` as `diane.jpg`. The homepage displays it as a circular portrait; a square, high-resolution image works best.
