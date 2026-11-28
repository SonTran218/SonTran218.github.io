# Hoang-Son Tran — academic homepage

A responsive academic homepage built with HTML, CSS, and JavaScript. It includes research, publications with topic filters, teaching, a brief CV, contact links, and an interactive sampling illustration.

No package installation or build step is required.

## Edit your homepage on GitHub

1. Open the repository and select the file you want to change.
2. Click the pencil icon to edit it.
3. Make your changes, then click **Commit changes**. For a small edit to your own site, commit to `main`.
4. Once GitHub Pages is configured, commits to the publishing branch update the website after deployment finishes. Check **Actions** if a change has not appeared.

| File | What to edit |
| --- | --- |
| `index.html` | Biography, research, teaching, academic background, CV link, and contact details |
| `publications.js` | Publication titles, authors, years, links, and topics |
| `style.css` | Colours, fonts, spacing, and responsive layout |
| `app.js` | Filtering and sampling illustration behaviour |
| `.nojekyll` | Keep this empty file; it tells GitHub Pages to serve the static files directly |

### Add a publication

Open `publications.js` and add an object inside the `window.PUBLICATIONS` array. Separate adjacent objects with commas. This is an example to replace with your own details:

```javascript
{
  year: 2026,
  type: "PREPRINT",
  title: "Your paper title",
  authors: "A. Author and B. Author",
  summary: "One sentence describing the contribution.",
  topic: "sampling",
  url: "https://arxiv.org/abs/REPLACE-WITH-PAPER-ID",
  linkLabel: "arXiv"
},
```

List coauthors without “With”; the page adds that word. Use one of `sampling`, `inference`, or `probability` for `topic`. Preserve quotation marks around text. If a text value contains a double quote, escape it as `\"`.

### Update your CV

In `index.html`, update the CV link's `href` to the URL of your current CV. To host the PDF in this repository instead, upload a file named `cv.pdf` alongside `index.html`, then use a relative link:

```html
<a href="cv.pdf" target="_blank" rel="noopener">Curriculum vitae</a>
```

Relative links work both for a personal homepage and for a site hosted under a repository path.

## Publish with GitHub Pages

Repository: [SonTran218/SonTran218.github.io](https://github.com/SonTran218/SonTran218.github.io).

The instructions below also work if you later move the site to a different repository.

1. Create a repository named `SonTran218.github.io` for your main personal homepage. A public repository supports GitHub Pages on GitHub Free.
2. Upload the website files directly into the repository root. `index.html` must be at the top level, not inside an extra `hoang-son-homepage` folder. Include `.nojekyll`.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then click **Save**.
6. Wait for the deployment to finish. Return to **Settings → Pages** and use **Visit site** to open the published address.

GitHub Pages publication makes the website publicly accessible. If you already have a repository or homepage, review its contents before uploading these files so you preserve anything you want to keep. A differently named repository can also host this site as a project website; use the address GitHub displays after deployment.

Official instructions: [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [Configuring a publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Preview on your computer

Download the repository and open `index.html` in a browser. Keep the other files in the same folder.

Alternatively, if Python is installed, run this command from the website folder:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000). Stop the server with `Ctrl+C`.

## Sampling illustration

The independent panel displays uniformly sampled points. The repulsive panel is a schematic well-spaced point pattern, not an exact determinantal point process sample. The illustration is labelled accordingly on the page.
