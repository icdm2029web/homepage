# ICDM 2029 — Osaka, Japan

Static website for ICDM 2029. Plain HTML, CSS, and vanilla JS — no build step, no
framework, no CMS. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000    # then visit http://localhost:8000
```

Deployable as-is to GitHub Pages, Netlify, Cloudflare Pages, or any static host.
See **[DEPLOY.md](DEPLOY.md)** for step-by-step hosting, custom domain setup, and a
pre-launch checklist. (Google Sites cannot host this — DEPLOY.md explains why.)

## Files

```
ICDM_2029/
├── index.html          Landing page
├── committee.html      Steering + Organizing Committee
└── assets/
    ├── css/style.css   All styling for both pages
    ├── js/main.js      Nav drawer, hero carousel, parked-link handling
    └── img/committee/  Committee headshots (11 files)
```

## Current state

No logo image is used anywhere. The brand mark is pure CSS type (`.brand`), and the
hero uses a CSS gradient plus an inline-SVG Osaka skyline — the only images on the
site are the committee headshots.

Everything not yet known is explicitly marked "To be announced" rather than filled
with a guess:

| Item | State |
|---|---|
| Conference dates | TBA (hero, at-a-glance strip, sidebar) |
| Venue | TBA (at-a-glance strip) |
| Contact email | TBA (sidebar + footer) |
| Steering Committee | Xindong Wu listed |
| Organizing Committee | 10 roles listed; 2 slots still TBA (see below) |
| Important Dates page | Not built — nav item marked TBA |
| Calls / Awards / Sponsors pages | Not built — nav items marked TBA |
| Host city film | Placeholder panel |

### Committee slots still open

Filled in from `ICDM2029.pptx`. Two slots remain "To be announced" because they were
marked provisional (red) in that file:

| Role | Pending |
|---|---|
| Publicity Chairs | 馬見塚先生（京都大学）— provisional, not yet confirmed |
| Local Chairs | 吉川先生（大阪成蹊大学）— provisional; Yuya Sasaki is confirmed |

Finance Chair was filled by Zhiwei Luo (Kobe University) after the pptx was written,
and Sponsorship Chairs — Shuqiong Wu (The University of Osaka) — was added as a new
role not present in that file.

Both are `is-empty` placeholder cards with an HTML comment marking them. Swap in a
`.member-item` with a photo (or `is-initials`) once confirmed.

### Photo and homepage sources

All eleven confirmed members have a headshot in `assets/img/committee/` and their
name links to their homepage. Photos are square, ≤400 px, JPEG q88, EXIF stripped —
162 KB for all eleven combined.

| Person | Photo source | Homepage linked |
|---|---|---|
| Xindong Wu | ICDM 2026 site | `faculty.hfut.edu.cn/wuxindong/en/` |
| Takashi Washio | ICDM 2026 site | Kansai U. faculty profile |
| Tadahiko Murata | ICDM 2026 site | researchmap |
| Xiaofeng Gao | ICDM 2026 site | `cs.sjtu.edu.cn/~gao-xf/` |
| Wenjie Zhang | UNSW Research profile | `cgi.cse.unsw.edu.au/~zhangw/` |
| Angela Bonifati | her LIRIS homepage | `perso.liris.cnrs.fr/angela.bonifati/` |
| Chen Li | his homepage (cropped) | `lichen7283.github.io` |
| Yuya Sasaki | his homepage | `yuya-s.github.io/en/` |
| Hanchen Wang | his homepage | `hanchen-wang.com` |
| Shuqiong Wu | researchmap avatar | `researchmap.jp/wusq-biomedical` |
| Zhiwei Luo | researchmap avatar | `researchmap.jp/read0133499` |

Worth a second look:

- **Chen Li's photo** is a crop from a casual full-body photo — the only one on his
  site. Worth asking him for a formal headshot.
- **Shuqiong Wu's and Zhiwei Luo's photos** are researchmap avatars, only 169 px
  square — fine at the 92 px display size but slightly soft on high-DPI screens.
  Replace if either supplies a larger file.
- **Xindong Wu is listed as Steering Committee Chair.** `ICDM2029.pptx` didn't state
  the role, but both the ICDM 2026 site and his public profile do, and it was added
  on request. Remove the `<p class="member-role">Chair</p>` line from his card to
  drop it.

Photos were taken from public academic pages, which is normal practice for a
conference committee page. Standard courtesy is still to let each chair know, and
to swap in whichever photo they prefer — several may want to supply their own.

Note: `Takashi WASHIO` in the source file was normalised to `Takashi Washio` to
match the casing of the other names. Change it back if the all-caps family name is
the intended house style.

## How to fill things in

### Dates, venue, contact
Search both HTML files for `To be announced` and `to be announced`. Each occurrence
is a real slot; replace the text and drop the `tba` class so it stops rendering in
the muted/italic placeholder style.

### Committee members
`committee.html` contains a `HOW TO ADD A MEMBER` comment block with copy-paste
markup for all three variants:

- **With a photo** — put the file in `assets/img/committee/` and use `<img>`.
- **No photo yet** — `<div class="member-photo is-initials">AB</div>` renders a
  navy initials avatar; needs no image file.
- **Person not yet known** — `<div class="member-photo is-empty"></div>` renders a
  hatched placeholder.

Large rosters (e.g. a full Program Committee) use the compact `.member-list`
variant instead of photo cards.

The comment above the Organizing Committee block lists the full set of chair roles
ICDM has used in recent editions, so you can keep, drop, or add categories.

### Activating a nav item
Nav entries for pages that don't exist carry `class="is-tba"` and a
`<span class="tba-tag">TBA</span>`. They are non-navigating and skipped by keyboard
focus so nobody lands on a 404. To activate one: delete the class and the span, and
point `href` at the new page. Update both HTML files plus the footer link list.

### Hero photography
The hero is one gradient slide. To use real Osaka photos, duplicate the
`.hero-slide` div, add `class="has-photo"` and
`style="background-image:url(assets/img/osaka-1.jpg)"`. The carousel arrows,
indicator dots, and autoplay switch on automatically once a second slide exists —
no JS change needed.

### Host city film
Replace the `.media-placeholder` div inside `.media-slot` with a `<video>` or
`<img>`, and remove the `is-placeholder` class so the slot returns to 16:9.

> Note on media weight: the ICDM 2026 site shipped a **469 MB** host-city MP4, which
> is most of its 515 MB total. If a film is produced for 2029, host it on a video
> platform and embed it, or compress it hard — don't commit a file that size.

### Rebranding / colours
All colours, fonts, and layout widths are CSS custom properties in the `:root`
block at the top of `assets/css/style.css`. Change them there, not inline.

### Adding an official logo
If an ICDM 2029 logo is later cleared for use, replace the two `<span>`s inside
`<a class="brand">` with a single `<img>` and add a height rule — the header layout
needs no other change. There is a comment marking the spot in `index.html`.

## Notes on what was deliberately *not* carried over from ICDM 2026

The 2026 site was a WebPlus CMS export. These artefacts were left behind on purpose:

- `frag="窗口1"` / `portletmode=` CMS placeholder attributes
- `_visitcount?siteId=271&...` tracking pixels (28 empty files)
- URL-encoded filenames such as `style.css?v=1.css` and `committee.css%3Fv=1.css`
- The news list duplicated twice in the HTML for a marquee, then de-duplicated by
  ~800 lines of JavaScript
- `lang="zh-CN"` on English-only pages
- Per-paragraph inline styles from the WYSIWYG editor
- Duplicate pages (`index.html`/`main.htm`, `dates`/`ImportantDates`,
  `calls`/`CallforResearchTrack`)

## Accessibility / quality baseline

Verified during setup: no broken internal links or dead anchors, balanced markup,
valid inline SVG, sequential heading levels, skip-link, `aria-current` on the active
nav item, `aria-expanded` on the menu toggle, keyboard-reachable dropdowns via
`:focus-within`, `prefers-reduced-motion` support, and a print stylesheet. Layout
checked at 500 px, 768 px, and 1440 px.
