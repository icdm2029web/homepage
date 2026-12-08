# Deploying the ICDM 2029 site

This is a plain static site: no build step, no server-side code, no database. Any
static host will serve it as-is. All internal paths are **relative**, so the site
works at a domain root (`icdm2029.org`) or in a subpath
(`user.github.io/icdm2029/`) with no changes.

## What gets deployed

The **contents** of this folder — with `index.html` at the top level:

```
index.html          <- must end up at the web root of whatever you deploy
committee.html
assets/css/style.css
assets/js/main.js
assets/img/committee/
```

`README.md` and `DEPLOY.md` are documentation; harmless to ship, or exclude them.

> Common mistake: uploading the `ICDM_2029` folder itself, which puts the site at
> `/ICDM_2029/index.html` and leaves the root showing a 404. Upload what's *inside*
> the folder, not the folder.

## Check it locally first

```sh
cd /path/to/ICDM_2029
python3 -m http.server 8000
```

Then open <http://localhost:8000>. Click through both pages and shrink the window
to phone width to confirm the nav drawer works.

---

## Option 1 — Netlify Drop (fastest, ~2 minutes, no account needed)

Best for getting a shareable URL immediately.

1. Go to <https://app.netlify.com/drop>
2. Drag the `ICDM_2029` folder onto the page.
3. You get a live URL like `https://random-name-123.netlify.app`.
4. Create a free account when prompted if you want to keep the URL permanently,
   rename it to something like `icdm2029`, or attach a custom domain.

**To update:** drag the folder again onto the same site's Deploys tab. There is no
version history unless you connect a Git repo, so this is best for a quick preview
rather than the long-term home.

---

## Option 2 — GitHub Pages (recommended for the real site)

Gives you version history, easy collaboration with the other chairs, and a free
custom domain with HTTPS.

1. Create a new repository, e.g. `icdm2029`. Public is required on free plans.
2. Copy the **contents** of this folder into the repository root, so the repo
   contains `index.html`, `committee.html`, and `assets/` at the top level.
3. Commit and push to the `main` branch.
4. In the repository: **Settings → Pages**.
5. Under **Build and deployment → Source**, choose **Deploy from a branch**.
6. Set branch to `main` and folder to **`/ (root)`**, then Save.
7. Wait ~1 minute. The site publishes at
   `https://<your-username>.github.io/icdm2029/`

**Serving at the root instead of a subpath:** name the repository
`<your-username>.github.io` — then it publishes at
`https://<your-username>.github.io/`. Only one such repo per account.

**Organisation account:** the same works under a GitHub organisation, which is a
better long-term owner for a conference site than a personal account, since it
survives people moving institutions.

**To update:** commit and push. The site redeploys automatically in under a minute.

**If you prefer to keep the folder structure as-is** rather than moving files to
the repo root, commit the whole `ICDM_2029` folder, rename it to `docs`, and in
step 6 choose folder **`/docs`** instead of `/ (root)`.

---

## Option 3 — Cloudflare Pages

Comparable to Netlify, with faster delivery in Asia — worth considering given the
audience for this conference is largely in Asia-Pacific.

1. Go to <https://pages.cloudflare.com> and sign in.
2. **Create a project → Connect to Git**, select the repository from Option 2.
3. Framework preset: **None**. Build command: **leave empty**. Output directory:
   **`/`** (or `ICDM_2029` if you kept the folder).
4. Deploy. You get `https://<project>.pages.dev`.

To skip Git entirely, use **Direct Upload** and drag the folder.

---

## Custom domain (e.g. `icdm2029.org`)

Worth registering early — it's the URL that goes in every call for papers, and it
lets you move hosts later without breaking links.

**GitHub Pages**
1. Repository **Settings → Pages → Custom domain**, enter the domain, Save.
   This writes a `CNAME` file into the repo — leave it there.
2. At your DNS registrar:
   - Subdomain (`www.icdm2029.org`): one `CNAME` record → `<username>.github.io`
     (or `<organization>.github.io`) — **excluding the repository name**
   - Apex (`icdm2029.org`): four `A` records →
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
     (verified against GitHub's documentation, August 2026 — re-check if it's been
     a while, as these have changed before)
3. Once DNS resolves, tick **Enforce HTTPS**.

**Netlify / Cloudflare Pages** — add the domain in the project's Domains panel and
follow the DNS instructions shown; both issue HTTPS certificates automatically.

DNS changes can take anywhere from minutes to a couple of hours to propagate.

---

## Before announcing the URL

Content that is still a placeholder — see the table in `README.md`:

- [ ] Conference dates (hero, at-a-glance strip, sidebar)
- [ ] Venue
- [ ] Contact email (currently "to be announced" in the sidebar and footer)
- [ ] Publicity Chair, second Local Chair, Finance Chairs

Also consider before wide announcement:

- [ ] Check both pages on a real phone, not just a narrow browser window
- [ ] Decide the canonical URL and use it consistently in all calls for papers
- [ ] Add a `favicon.ico` or `favicon.png` to the root and link it in both
      `<head>`s — there is currently no favicon
- [ ] If you want analytics, add the snippet to both pages' `<head>`

## Keeping it maintainable

- Never introduce a build step unless someone is committed to maintaining it.
  The value of this site is that any future Web Chair can edit two HTML files.
- Colours, fonts, and widths are CSS custom properties in the `:root` block of
  `assets/css/style.css`. Change them there.
- **Do not commit large media.** The ICDM 2026 site shipped a 469 MB host-city MP4,
  which was most of its 515 MB total. GitHub blocks files over 100 MB and warns
  above 50 MB. Host video on YouTube or Vimeo and embed it.
- Hand over the repository (or transfer it to a conference-owned organisation)
  rather than leaving it on one person's personal account.

## Why not Google Sites

Google Sites is a page builder, not a file host: it has no HTML/CSS/JS upload and
no custom CSS or JS. Code pasted into an Insert → Embed block is sanitised by
Google, and its documentation lists custom navigation systems and multi-file
websites among the things that do not work. Every route that would preserve this
design still requires hosting these files somewhere else and embedding them in an
iframe — which adds nested scrollbars, breaks the sticky header, degrades mobile,
and leaves the embedded content out of site search. If a Google Sites URL is ever
mandated, host the files as above and add a **Full page embed** page pointing at
them, accepting those trade-offs.
