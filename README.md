# HPMat2027 — High-Pressure Materials workshop website

Official public website (static HTML/CSS, in English) of HPMat2027 (High-Pressure Materials), a workshop to be held in June 2027 at IC2MP,
UMR 7285 CNRS – Université de Poitiers. Working documents (speaker survey, proposed organisation and fees) are in a separate
private repository, `HPMat2027-orga`: never put drafts here. It will be hosted at <https://2027.hpmat.org> (static files served by the hpmat.org web server);
until then it is previewed with GitHub Pages at <https://john-akapulco.github.io/HPMat2027/>.
The layout follows the conference-site format of <https://cs2pa2026.sciencesconf.org/>: banner, horizontal menu,
single column, footer.

## Pages

| File | Content |
|---|---|
| `index.html` | Welcome: scope, key dates, organizers, acknowledgement |
| `registration.html` | Registration (opens March 2027) |
| `program.html` | Program |
| `practical.html` | Practical information: venue, travel, accommodation |
| `organisation.html` | Committees |
| `assets/style.css` | Shared stylesheet |

Text still to be provided is marked `[...]` and labelled **TBC** on the pages.

## Preview locally

```sh
open index.html
```

## Publishing on GitHub Pages

The repository must be public (free GitHub plan). In **Settings → Pages**, set the source to
*Deploy from a branch*, branch `main`, folder `/ (root)`.
