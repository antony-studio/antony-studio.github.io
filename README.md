# Antony Studio portfolio

Status: online at https://antony-studio.github.io since 14 Dec 2026. Updated 18 Dec: Work shows 6 thumbnail redesign cases (Gilded Metropolis, Absolute Mysteries, My Andy Buck, Jaliyah Kreationz, TechXplainer, jane <3; jane has version A only). Own-channel tiles removed for now (files kept in images/thumbnails/01–03.webp). Video and e-learning hidden.

One static page (`index.html`, `styles.css`, `main.js`) for the Upwork work: thumbnails, video editing, e-learning. Same look as heligonsystems.com. No build step.

## Add your work

1. Export each image at **1280×720**, as **.webp**, under **250 KB**.
2. Save it under the name shown on its tile:
   - `images/thumbnails/01.webp` … `03.webp` (The Way Through It, not shown on the page for now)
   - Redesign cases: `images/thumbnails/redesigns/<channel>-before.webp`, `-a.webp`, `-b.webp` (plan in `../Portfolio_Thumbnail_Briefs.md`, picks in `../Thumbnail_Redesign_Shortlist.md`). In `index.html`, copy the whole `<article class="work case">` block, change the channel, video title, image names and the two notes. Keep the "Redesign concept" tag.
   - `images/video/01.webp` … `03.webp` (a still from the video)
   - `images/elearning/01.webp` … `03.webp` (a screen from the course)
   - The stack at the top uses three redesign images (set in `index.html`, `.tile-ph s1`–`s3`): put your three best there.
3. In `index.html`, find the tile and change its title. The small tag after it is the niche (Explainer, Documentary, Tech review).
4. Video or course tile with a link: add `href="https://..."` to its `<a class="work">`.
5. More tiles: copy a whole `<a class="work" ...>…</a>` line and change the numbers.
6. `images/share.jpg` (1200×630) is the picture shown when the link is shared. Optional.

Tiles with no image show a grey placeholder with the file name, so the page never looks broken.

## Links to send clients

Each filter has its own link. It opens the page at Work with only those pieces showing:

- `https://antony-studio.github.io/#thumbnails`
- `https://antony-studio.github.io/#video`
- `https://antony-studio.github.io/#elearning`
- `https://antony-studio.github.io/#work` (everything)

Clicking a filter on the page also updates the address bar, so you can copy the link from there.

## Your Upwork link

Paste your profile URL into `UPWORK_PROFILE` at the top of `main.js`. Until then the buttons scroll to the About section.

## Check these lines before going live

They are written as if true. Change anything that isn't:

- About: "years building websites and digital tools".
- Tools: Photoshop, Premiere Pro, After Effects, Articulate.
- How I work: "First drafts in 24 hours", "Two rounds of changes".
- About: "I reply within a day".

Rules: no made-up reviews, view counts or client logos; no email or phone (Upwork doesn't allow contact details before a contract).

## Put it online (GitHub Pages, free)

1. On GitHub, signed in as you: **+ → New organization → Free**, name it **antony-studio**.
2. In that organization, create a public repository named **antony-studio.github.io** (empty, no README).
3. Then, from this folder:

```bash
git remote add origin https://github.com/antony-studio/antony-studio.github.io.git
git push -u origin main
```

4. Repository **Settings → Pages**: Source "Deploy from a branch", branch `main`, folder `/ (root)`. The site appears at **https://antony-studio.github.io** within a minute or two.

Preview locally: `python3 -m http.server 4450` in this folder, then open http://localhost:4450.
