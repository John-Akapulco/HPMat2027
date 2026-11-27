/**
 * Creates the "HPMat2027 — Speaker survey" Google Form and its response spreadsheet.
 *
 * How to use (once):
 *   1. Go to https://script.google.com, click "New project".
 *   2. Replace the default code with this whole file, save.
 *   3. Select the function "createSurveyForm" and click "Run". Accept the authorisations
 *      (Google Forms + Google Sheets in your own Drive).
 *   4. Open "Execution log": it prints the public link (to put in survey.html in place of FORM_URL),
 *      the edit link, and the response spreadsheet link.
 *
 * Running it again creates a new, separate form. Edit the lists below before running.
 */

const FORM_TITLE = 'HPMat2027 — Speaker and colleague survey';

const WEEKS = [
  'Mon 31 May – Fri 4 June 2027',
  'Mon 7 – Fri 11 June 2027',
  'Mon 14 – Fri 18 June 2027',
  'Mon 21 – Fri 25 June 2027',
  'Mon 28 June – Fri 2 July 2027',
];

// Draft list of scientific themes: edit freely before running.
const THEMES = [
  'Crystal structure prediction (random search, evolutionary and global optimisation methods)',
  'Machine-learning interatomic potentials and foundation models for materials',
  'Chemistry of materials under high pressure: theory',
  'High-pressure synthesis and in-situ characterisation (DAC, XRD, Raman, shock)',
  'Polynitrogen compounds and high-energy-density materials',
  'Hydrides and superconductivity under pressure',
  'Chemical bonding in extended solids (COHP/COBI, ELF, QTAIM, electron counting)',
  'Metastability and recoverability: phonons, elastic stability, molecular dynamics',
  'Light-element networks: carbon, boron, nitrogen and their compounds',
  'Data-driven materials discovery, databases and automated / AI-driven workflows',
];

function createSurveyForm() {
  const form = FormApp.create(FORM_TITLE);
  form.setDescription(
    'Thank you for helping us prepare HPMat2027 (High-Pressure Materials), to be held in Poitiers, France, in June 2027 ' +
    '(IC2MP, UMR 7285 CNRS – Université de Poitiers).\n' +
    'This survey takes about 10 minutes. Multiple-choice questions include an "Other" field ' +
    'for your own answer. Your answers are seen only by the organisers.'
  );
  form.setProgressBar(true);
  form.setAllowResponseEdits(true);
  form.setCollectEmail(false);
  form.setConfirmationMessage(
    'Thank you! Your answers have been recorded. You can come back and edit them with the link below.'
  );

  const emailCheck = FormApp.createTextValidation()
    .setHelpText('Please enter a valid e-mail address.')
    .requireTextIsEmail()
    .build();

  // ---------- Part 1: About you ----------
  form.addSectionHeaderItem().setTitle('Part 1 — About you');
  form.addTextItem().setTitle('Full name').setRequired(true);
  form.addTextItem().setTitle('E-mail').setValidation(emailCheck).setRequired(true);
  form.addTextItem().setTitle('Institution / laboratory').setRequired(true);
  form.addTextItem().setTitle('Country').setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Position')
    .setChoiceValues(['Professor / research director', 'Associate professor / permanent researcher',
                      'Post-doctoral researcher', 'PhD student', 'Industry'])
    .showOtherOption(true)
    .setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('Would you be able to attend the workshop in June 2027?')
    .setChoiceValues(['Yes, as an invited speaker', 'Yes, as a participant',
                      'Probably, depending on the dates', 'No'])
    .showOtherOption(true)
    .setRequired(true);

  // ---------- Part 2: Availability ----------
  form.addPageBreakItem().setTitle('Part 2 — Availability in June 2027');
  form.addGridItem()
    .setTitle('For each week, are you available?')
    .setHelpText('The workshop will last 2 to 3 days within one of these weeks.')
    .setRows(WEEKS)
    .setColumns(['Available', 'Possible if needed', 'Not available'])
    .setRequired(true);
  form.addCheckboxItem()
    .setTitle('Days of the week you would prefer (several answers possible)')
    .setChoiceValues(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'No preference']);
  form.addMultipleChoiceItem()
    .setTitle('Preferred duration of the workshop')
    .setChoiceValues(['2 days', '2½ days', '3 days', 'No preference'])
    .showOtherOption(true);
  form.addMultipleChoiceItem()
    .setTitle('Preferred format')
    .setChoiceValues(['In person only', 'In person, with online streaming of the talks', 'Hybrid (remote talks allowed)'])
    .showOtherOption(true);
  form.addParagraphTextItem()
    .setTitle('Constraints on dates (other conferences, teaching, exams, holidays…)');

  // ---------- Part 3: Scientific themes ----------
  form.addPageBreakItem().setTitle('Part 3 — Scientific themes and your talk proposal');
  form.addCheckboxItem()
    .setTitle('Which themes should the workshop cover? (several answers possible)')
    .setChoiceValues(THEMES)
    .showOtherOption(true)
    .setRequired(true);
  form.addListItem()
    .setTitle('Which ONE theme matters most to you?')
    .setChoiceValues(THEMES.concat(['Other (see the comment below)']));
  form.addParagraphTextItem()
    .setTitle('Other themes, round tables or special sessions you would like to propose');
  form.addTextItem()
    .setTitle('Provisional title of your talk (if you plan to speak)');
  form.addParagraphTextItem()
    .setTitle('A few lines on the content of your talk (optional)');
  form.addParagraphTextItem()
    .setTitle('Colleagues you would recommend as invited speakers (name, institution)');

  // ---------- Part 4: Organisation and committees ----------
  form.addPageBreakItem()
    .setTitle('Part 4 — Organisation and committees')
    .setHelpText('Please look at the proposed organisation chart on the workshop website ("Organisation" page).');
  form.addScaleItem()
    .setTitle('How well does the proposed organisation suit you?')
    .setBounds(1, 5)
    .setLabels('Not at all', 'Very well');
  form.addCheckboxItem()
    .setTitle('Would you be willing to… (several answers possible)')
    .setChoiceValues(['Join the Scientific Committee', 'Join the Local Organising Committee',
                      'Chair a session', 'Review contributed abstracts', 'Judge the student poster prize',
                      'None of these'])
    .showOtherOption(true);
  form.addParagraphTextItem()
    .setTitle('Colleagues you would suggest for the Scientific Committee (name, institution)');
  form.addParagraphTextItem()
    .setTitle('Comments or suggestions on the organisation and the format (talk length, posters, sessions…)');

  // ---------- Part 5: Registration fees ----------
  form.addPageBreakItem()
    .setTitle('Part 5 — Registration fees')
    .setHelpText('Please look at the proposed fees on the workshop website ("Registration fees" page).');
  form.addMultipleChoiceItem()
    .setTitle('Reasonable early-bird fee for academics')
    .setChoiceValues(['Less than 200 €', '200–250 €', '250–300 €', '300–350 €', 'More than 350 €'])
    .showOtherOption(true);
  form.addMultipleChoiceItem()
    .setTitle('Reasonable early-bird fee for PhD and Master students')
    .setChoiceValues(['Free', 'Less than 100 €', '100–150 €', 'More than 150 €'])
    .showOtherOption(true);
  form.addCheckboxItem()
    .setTitle('What should the fee include? (several answers possible)')
    .setChoiceValues(['Lunches', 'Coffee breaks', 'Workshop dinner', 'Social event / visit',
                      'Printed book of abstracts', 'Workshop bag / goodies'])
    .showOtherOption(true);
  form.addMultipleChoiceItem()
    .setTitle('For invited speakers, the fee should be…')
    .setChoiceValues(['Waived', 'Reduced', 'The same as for other participants'])
    .showOtherOption(true);
  form.addMultipleChoiceItem()
    .setTitle('How would your institution pay?')
    .setChoiceValues(['Credit card', 'Purchase order / bank transfer', 'I do not know yet'])
    .showOtherOption(true);
  form.addParagraphTextItem()
    .setTitle('Comments on the fees, grants for students, possible sponsors');

  // ---------- Part 6: Other comments ----------
  form.addPageBreakItem().setTitle('Part 6 — Anything else?');
  form.addParagraphTextItem().setTitle('Any other comment or suggestion');
  form.addCheckboxItem()
    .setTitle('Contact')
    .setChoiceValues(['I agree to be contacted by e-mail about the workshop']);

  // ---------- Response spreadsheet ----------
  const sheet = SpreadsheetApp.create(FORM_TITLE + ' (responses)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  Logger.log('PUBLIC LINK (put in survey.html in place of FORM_URL): ' + form.getPublishedUrl());
  Logger.log('EDIT LINK (organisers only): ' + form.getEditUrl());
  Logger.log('RESPONSES SPREADSHEET: ' + sheet.getUrl());
}
