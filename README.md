# HPMat2027 — High-Pressure Materials workshop website

Static website (HTML/CSS, in English) for preparing HPMat2027 (High-Pressure Materials), a workshop to be held in June 2027 at IC2MP,
UMR 7285 CNRS – Université de Poitiers. It will be hosted at <https://2027.hpmat.org> (static files served by the hpmat.org web server);
until then it is previewed with GitHub Pages at <https://john-akapulco.github.io/HPMat2027/>.
The layout follows the conference-site format of <https://cs2pa2026.sciencesconf.org/>: banner, horizontal menu,
single column, footer.

## Pages

| File | Content |
|---|---|
| `index.html` | Welcome: scope, provisional timeline, link to the survey, organizers, acknowledgement |
| `survey.html` | Speaker and colleague survey (embedded Google Form) |
| `program.html` | Program (format now, day-by-day schedule later) |
| `practical.html` | Practical information: venue, travel, accommodation |
| `organisation.html` | Committees: proposed organisation chart, Scientific and Local Organising Committees, format |
| `registration.html` | Proposed registration fees |
| `assets/style.css` | Shared stylesheet |
| `google-form/create_survey_form.gs` | Google Apps Script that creates the survey form and its response spreadsheet |

Text still to be provided is marked `[...]` and labelled **TBC** on the pages.

## Creating the survey (Google Forms)

1. Open <https://script.google.com>, click **New project**, then paste in `google-form/create_survey_form.gs`.
2. Run `createSurveyForm` and accept the authorisations.
3. In `survey.html`, uncomment the SURVEY BLOCK, replace both `FORM_URL` with the **public link** from the execution log, and remove the "will open soon" notice.
4. Responses go to a Google Sheet in your Drive (link in the log).

## Preview locally

```sh
open index.html
```

## Publishing on GitHub Pages

The repository must be public (free GitHub plan). In **Settings → Pages**, set the source to
*Deploy from a branch*, branch `main`, folder `/ (root)`.
