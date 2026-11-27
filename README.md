# HPMat2027 — High-Pressure Materials workshop website

Static website (HTML/CSS, in English) for preparing HPMat2027 (High-Pressure Materials), a workshop to be held in June 2027 at IC2MP,
UMR 7285 CNRS – Université de Poitiers. It is published with GitHub Pages at <https://john-akapulco.github.io/HPMat2027/>.

## Pages

| File | Content |
|---|---|
| `index.html` | Home: scope, provisional timeline, links to the survey |
| `survey.html` | Speaker and colleague survey (embedded Google Form) |
| `organisation.html` | Proposed organisation chart, Scientific and Local Organising Committees, format |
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
