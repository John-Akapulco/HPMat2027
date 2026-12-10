# HPMat2027 — High-Pressure Materials workshop website

Official public website (Jekyll + Markdown, in English) of HPMat2027 (High-Pressure Materials), a workshop to be held on 7–11 June 2027 at IC2MP,
UMR 7285 CNRS – Université de Poitiers. Working documents (speaker survey, proposed organisation and fees) are in a separate
private repository, `HPMat2027-orga`: never put drafts here. It will be hosted at <https://2027.hpmat.org> (static files served by the hpmat.org web server);
until then it is previewed with GitHub Pages at <https://john-akapulco.github.io/HPMat2027/>.
The layout follows the conference-site format of <https://cs2pa2026.sciencesconf.org/>: banner, horizontal menu,
single column, footer.

## Editing the text: Pages CMS

The pages are Markdown files in `pages/`. Edit them in the browser with **Pages CMS**:

1. Go to <https://app.pagescms.org> and sign in with GitHub.
2. Install the Pages CMS GitHub App on the account `John-Akapulco` (only this repository is needed).
3. Open the repository `HPMat2027`. In the left menu:
   - **Pages**: the text of each page (title, optional highlighted notice, body in a word-processor-like editor);
   - **Menu**: the items of the menu bar, in order;
   - **Banner and footer**: banner title, subtitle, dates and place, footer text, contact e-mail.
4. **Save** commits the change; the site is rebuilt within about a minute.

The configuration of the editor is in `.pages.yml`.

## Files

| File | Content |
|---|---|
| `pages/*.md` | Page text (front matter: `title`, `permalink`, `notice`) |
| `_data/menu.yml` | Menu bar |
| `_data/site.yml` | Banner and footer text |
| `_layouts/default.html` | Page template: banner, menu, notice, footer (do not edit from Pages CMS) |
| `assets/style.css` | Stylesheet |
| `_config.yml` | Jekyll settings |

## Building

GitHub Pages builds the site with Jekyll on every push (branch `main`, folder `/`). To preview locally:

```sh
conda run -n jekyll jekyll serve    # then open http://127.0.0.1:4000/
```
