# Saurabh & Chaitali: Wedding Invitation

A static, mobile-first invitation microsite (HTML, CSS, vanilla JS, GSAP).
No backend, database or paid services. It deploys to GitHub Pages.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs ./dist
npm run preview    # serve the production build
```

Requires Node 18+ (Node 22 recommended).

## Where to edit things

**All content lives in one file: `src/data/weddingData.js`.** Nothing is duplicated elsewhere.

| To change | Edit in `weddingData.js` |
|---|---|
| Names, welcome text | `couple`, `welcome` |
| Hero photo and crop focus | `hero.image`, `hero.focusDesktop`, `hero.focusMobile` |
| Our Story text and portraits | `story` (replace the placeholder paragraphs; add `chapters` if you like) |
| Gallery photos, captions, shapes | `gallery.items` |
| Event dates, times, places | `events` |
| Haldi photos | `haldi.photos` |
| Venue photo and map | `wedding`, `wedding.location` |
| Countdown wording | `countdown` |
| Family names | `family.families[].members` |
| Final photo | `final.photo` |
| Music file | `audio.src` |

### Adding photographs
Drop files into `public/assets/images/` using the filenames already listed in `weddingData.js`:

```
hero/hero.jpg                   full-screen hero (landscape works best on desktop, portrait-friendly crop on mobile)
hero/og-cover.jpg               1200×630 image shown in WhatsApp link previews
details/saurabh.jpg, chaitali.jpg, together.jpg
prewedding/prewedding-01.jpg …  gallery
haldi/haldi-01.jpg …            Haldi section
wedding/venue.jpg, final.jpg
```

- Until a file exists, the site shows an elegant "S & C" placeholder tile. Nothing breaks.
- To add more gallery photos, add an entry to `gallery.items`. `ratio` can be `portrait`, `tall`, `square`, `landscape` or `wide`. Photos are never stretched; they are cropped with `object-fit: cover`.
- To add a video, use the commented `type: 'video'` example (put the MP4 and a poster image in `public/assets/`).
- Run `npm run images` to shrink oversized photos (max 2000px wide, JPEG quality 82). Originals are saved to `photos-original/` (git-ignored). Aim for under ~400 KB per photo, because most guests will open the link on mobile data.

### Pre-wedding film (YouTube)
Paste the YouTube link into `film.youtubeUrl` in `weddingData.js` (watch, youtu.be, shorts and embed links all work). Until a link is set, the whole section stays hidden. The video loads only when a visitor taps play, so the page stays fast, and playing it pauses the site music. For a vertical video set `film.aspect` to `'9 / 16'`. Make sure the video is **Public** or **Unlisted** on YouTube and that embedding is allowed.
### Replacing the music
Two optional tracks go in `public/assets/audio/` (paths are set in `audio` inside `weddingData.js`):

- `entry-music.mp3`: on the welcome screen. Visitors tap **Play music** to start it. When they press **Enter Invitation**, it crossfades into the main track.
- `wedding-music.mp3`: the main track inside the invitation, controlled by the floating music button.

Music never autoplays; it only starts after a tap. Each control appears only if its file exists. Use music you own or that is properly licensed. Keep files small (roughly 2 to 4 MB, 96 to 128 kbps) for mobile data.
### Editing the timeline / adding functions
Events live in `events`. The timeline, Haldi section, Wedding section and countdown all read from that list.
Mehendi & Sangeet (31 December 2026, 6:00 PM, Ner, Dhule) are already listed. To add another function, copy an entry, give it a unique `id` and fill in `startsAt` (for example `'2027-01-01T11:00:00+05:30'`), `venue`, `location`, `mapsUrl` and `description`. Events sort by date automatically.

**Add to calendar:** every event gets a Google Calendar link and an `.ics` download (Apple Calendar, Outlook and others), and the timeline has a **Save all the dates** button. Calendar entries use each event's `durationMinutes` (default 180) because no end times were provided. Each entry includes the venue, the directions link and a one-day-before reminder.

### Changing venue information
- Wedding venue text: `events` → the `wedding` entry (`venue`, `location`).
- Haldi, Mehendi and Sangeet location and directions link: their entries in `events` (`location`, `mapsUrl`).
- **Directions button:** in `wedding.location`, set either
  - `mapsUrl`: a Google Maps share link for the exact venue (best), or
  - `mapsQuery`: an exact address, from which a directions link is built.

  While both are empty, the button reads "Directions coming soon".

> Note: the wedding venue is currently written exactly as supplied: *"DDL Lawns & Gautala Lawns & Gautala Resort"*. Please check it and edit `events` if it should read differently.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to the `master` (or `main`) branch.
2. In the repo, open **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `master` or `main`. The workflow in `.github/workflows/deploy.yml` builds the site and publishes it.
4. Your invitation will be at `https://<username>.github.io/<repo-name>/`.

The build uses relative asset paths (`base: './'`), so it works at any URL path. Every section is an in-page anchor (`/#wedding`), so refreshing or opening a section link directly works.

### WhatsApp link preview
Open Graph tags are in `index.html`. WhatsApp needs absolute URLs, so the workflow sets `SITE_URL` automatically. For a manual build use:

```bash
SITE_URL=https://username.github.io/repo-name/ npm run build
```

Add a 1200×630 `public/assets/images/hero/og-cover.jpg` for the preview image. WhatsApp caches previews, so test with a fresh link after changes.

## Project structure

```
index.html
vite.config.js
package.json
scripts/optimize-images.mjs
public/                      copied as-is to the site
  favicon.svg
  assets/images/{hero,prewedding,haldi,wedding,details}/
  assets/audio/wedding-music.mp3
src/
  data/weddingData.js        ← all content
  css/ variables · global · sections · animations · responsive
  js/
    main.js                  entry point
    render.js                builds sections from the data
    art.js                   SVG artwork (Ganesha, marigold, lotus, feather, icons)
    welcome.js  navigation.js  gallery.js  countdown.js  audio.js  animations.js  utils.js
.github/workflows/deploy.yml
```

## Behaviour notes

- **Countdown** targets `2027-01-02T17:45:00+05:30`, which is the same instant for every visitor whatever their device time zone. It never shows negative values, and after the wedding it shows a thank-you message.
- **Reduced motion:** with `prefers-reduced-motion`, scroll animations, falling petals and parallax are disabled and all content is simply visible.
- **No JS animation dependency:** content is only hidden before reveal while GSAP is running. If animation fails, the page remains fully readable.
- Icons are inlined [Lucide](https://lucide.dev) SVGs, so there is no extra icon library.
- Fonts (Cormorant Garamond, Manrope, Noto Serif Devanagari) load from Google Fonts. Text shows in fallback serif/sans fonts until they arrive.





