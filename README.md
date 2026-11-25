# Dr Ajay Chourasia – Research Portfolio Website

Plain HTML/CSS/JavaScript – no build step. Open `index.html` to preview locally; publish by uploading the whole folder (or pushing to GitHub) to Netlify.

## What's new in this version
- **Faster loading** – slideshow photos resized (78 MB → 7.5 MB) and loaded a few at a time as the slideshow turns.
- **Search engines & link previews** – title/description, Open Graph & Twitter tags, preview image (`assets/og-card.jpg`), Google "Person" data, favicon, `robots.txt`, `sitemap.xml`, and a plain-text summary inside the page for crawlers.
- **Impact band** under the header with count-up numbers (edit in `data/profile.js` → `impact`).
- **Impact Map of India** (Overview › Impact Map of India) – 66 locations from the project list on India's official boundary; filters, zoom, Himalaya view, click-through to project details.
- **Journey Timeline** (Overview › Journey Timeline) – chart of publications and projects per year with milestone markers, plus an animated timeline.
- **Downloads** section – Books (online reader + download) and CV & Documents.
- **Invite me to speak** – button in the header, floating button and footer link. Each is a plain `mailto:` link that opens the visitor's own email app with a new draft addressed to `ajaycbri@gmail.com`. No form, Netlify Forms or third-party service is used.
- **Dark mode** toggle (top-right), shorter menu labels, footer with profile links.

## Folder structure
```
index.html            page (head tags for Google & link previews, invite form)
styles.css            base theme          features.css   new features + dark mode
app.js                navigation, sections, slideshow (lazy loading)
features.js           impact band, map, journey, downloads reader, invite form, dark mode
robots.txt, sitemap.xml, netlify.toml
data/
  profile.js          name, role, intro, CV paths, portrait, EMAIL, PROFILE LINKS, IMPACT NUMBERS, talk topics
  slides.js           slideshow photos and captions
  navigation.js       menu sections and topics
  ppt.js              text and photos for the portfolio slides
  publications.js     publications lists
  projects.js         project lists (also the source for the map)
  mapdata.js          generated map (see "Map" below)
  journey.js          timeline milestones
  downloads.js        books and documents for the Downloads section
assets/
  slides/  img/  cv/  profile/   (as before; portrait is now portrait.jpg)
  books/              PUT BOOK PDFs HERE (covers/ for optional cover pictures)
  og-card.jpg         picture shown when the link is shared
tools/build_map.py    rebuilds data/mapdata.js (only when new places are added)
```

## Book covers (Overview-style shelf: Downloads › Books)
- **Where to put the pictures:** `assets/books/covers/` (create the folder if needed). Use short names with no spaces, e.g. `rudraksha-2025.jpg`. Best size about 600 × 850 px (portrait, 7:10); JPG, PNG or WebP.
- **Where to add the details:** `data/downloads.js`, in the `books` list. One line per book. Copy `data/downloads.EXAMPLE.js` for a ready-to-paste example.
- Every cover is shown in the same frame, so the shelf stays aligned whatever the picture size. If `cover` is empty or the file is missing, a designed cover (title, year, author) is drawn automatically.
- To add more books later, copy one `{ ... },` line and edit it. The layout adjusts by itself.

## Adding the soft copy of a book
1. Copy the PDF into `assets/books/`, e.g. `assets/books/rudraksha-2025.pdf` (short name, no spaces).
2. Open `data/downloads.js`, find the book and set `file: "assets/books/rudraksha-2025.pdf"`.
3. Optional: put a cover picture (about 600 × 850 px JPG) in `assets/books/covers/` and set `cover: "assets/books/covers/rudraksha-2025.jpg"`. Without it, a designed cover is drawn automatically.
4. `download: true` shows a Download button; `download: false` allows reading online only (note: anyone who can read a PDF online can still save it).
5. To add a new book, copy one `{ ... },` line and edit it.
6. Upload / commit and push. Keep each PDF under about 20 MB (compress large scans first, e.g. with ilovepdf.com → Compress PDF). For very large books, upload to Google Drive, share as "Anyone with the link", and use `file: "https://drive.google.com/file/d/FILE_ID/preview"`.

On phones the book opens in the phone's own PDF reader; on computers it opens inside the page.

## "Invite me to speak" – email draft (no setup needed)
The three Invite buttons open the visitor's email app with a new draft. To change the address, subject or the starting text of the message, edit the three lines at the top of `features.js`:
```
var INVITE_EMAIL='ajaycbri@gmail.com';
var INVITE_SUBJECT='Invitation to speak';
var INVITE_BODY='...';
```
Nothing is sent through the website, so there is nothing to enable in Netlify. (`thank-you.html` is no longer used and was removed.)

## CV buttons
Brief CV and Detailed CV open the PDF in a new tab (`target="_blank" rel="noopener noreferrer"`). The file paths are `briefCV` and `detailedCV` in `data/profile.js` (assets/cv/brief-cv.pdf and detailed-cv.pdf).

## Award pictures
Any slide whose title or section contains award, honour, recognition, felicitation, certificate, fellowship, medal or prize is shown with equal-size frames and uncropped pictures. To change the words, edit `AWARD_RE` in `app.js`.

## Profile links & impact numbers
`data/profile.js` → `links` (Google Scholar, ORCID, Scopus, LinkedIn, …) appear in the footer. Add the same links to the `"sameAs"` list in `index.html` so Google connects them to you.
`impact` controls the six numbers under the header.

## Map
`data/mapdata.js` is generated from `data/projects.js` by `tools/build_map.py` (instructions at the top of that file). Adding a project in a place already on the map needs a rebuild; until then the project still appears in the Projects lists. India's boundary is the official composite boundary (Survey of India based, via DataMeet).

## Journey timeline
Edit milestones in `data/journey.js`. The chart below them is drawn automatically from publication and project years.

## Your own domain (recommended)
Buy e.g. `ajaychourasia.in`, then Netlify → Domain management → Add a domain. Afterwards replace `https://dr-ajaychourasia.netlify.app` in `index.html`, `robots.txt` and `sitemap.xml`.

## After publishing
- Google Search Console (search.google.com/search-console): add the site, submit `sitemap.xml`.
- Check the link preview: share the link in WhatsApp, or use the LinkedIn Post Inspector (linkedin.com/post-inspector).
