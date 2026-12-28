export const home = {
  heading: ['Careful work.', 'Clear answers.'],
  lead: 'A physician-led practice for people who like to know what to expect before they decide anything.',
  action: 'Explore by area',
};

export const firstVisit = {
  title: 'Your first visit',
  steps: [
    { title: 'You talk first', text: 'Tell us what you have noticed and what you would like to leave alone.' },
    { title: 'We look together', text: 'Your clinician examines the area in good light and explains what they see.' },
    { title: 'You hear the options', text: 'Time, recovery and price for each one, written down to take home.' },
    { title: 'You decide later', text: 'Nothing has to happen that day. Sometimes we\u2019ll suggest doing nothing.' },
  ],
};

export const recovery = {
  title: 'Can I go to work tomorrow?',
  intro: 'Choose a treatment, then move through the two weeks after a visit.',
  treatmentLabel: 'Treatment',
  dayLabel: 'Days after your visit',
  /** Shown first: the treatment and day where the question matters most. */
  start: { slug: 'light-peel', step: 1 },
  care: 'Everyone heals differently. Your clinician will tell you what to watch for.',
  more: 'More about',
};

export const doctor = {
  approach: [
    'Every consultation here is with a physician, and it is long enough to ask the second question.',
    'We work in small steps. It is easier to add something in a month than to wish you had waited.',
  ],
  portrait: 'Your clinician\u2019s portrait goes here',
  placeholders: [
    { label: 'State medical license', value: 'Add the license number and a link to check it' },
    { label: 'Board certification', value: 'Add the board and specialty' },
    { label: 'Who else sees patients', value: 'Add each person\u2019s name, role and supervision' },
  ],
};

export const results = {
  title: 'Results belong to patients',
  text: 'Your patients\u2019 photos go here, with written consent. Same light, same angle, and the date of each one.',
  before: 'Your first photo',
  after: 'Your second photo',
  control: 'Compare the two photo placeholders',
};

export const visit = {
  title: 'Find us',
  details: [
    { label: 'Parking', text: 'Free spaces behind the building, with two beside the door.' },
    { label: 'Getting in', text: 'Step-free entrance and an elevator to Suite\u00a03. Doorways are 36 inches wide.' },
  ],
};

export const treatmentPages = {
  title: 'Treatments',
  intro: 'Eight options, with the time each takes and what the days after are like.',
  any: 'Any',
  maxPrices: [150, 300],
  none: 'Nothing fits all three. Try removing one, or ask at a consultation.',
  clear: 'Clear filters',
  askedAbout: 'People ask about it for',
  after: 'The two weeks after',
  notFor: 'When to consider something else',
  related: 'Also considered for similar questions',
};

export const consultation = {
  title: 'Your consultation',
  withList: 'You would like to talk about',
  empty: 'You haven\u2019t chosen any treatments, and that\u2019s fine. Many people arrive with only a question.',
  change: 'Explore by area',
  note: 'Please don\u2019t include medical details here.',
  steps: ['Which day suits you?', 'Morning or afternoon?', 'What should we call you?', 'Does this look right?'],
  times: ['Morning', 'Afternoon'],
  nameLabel: 'First name',
  missing: ['Choose a day to continue.', 'Choose morning or afternoon to continue.', 'Add a first name to continue.'],
  finish: 'Finish demo',
  doneTitle: 'That\u2019s the whole request',
  done: 'This is a sample site, so nothing was booked. On your site this would go to your booking system.',
  again: 'Start again',
  noScript: 'This demo needs JavaScript. On a real site you could also call or write to the practice.',
};

export const notFound = {
  title: 'This page isn\u2019t here',
  text: 'It may have moved. These are good places to go next.',
};
