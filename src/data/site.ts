export type Day = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface Site {
  name: string;
  description: string;
  address: string[];
  phone: string;
  email: string;
  /** null means closed. */
  hours: Record<Day, { open: string; close: string } | null>;
  hoursText: string;
  clinician: string;
  ribbon: { text: string; ask: string; email: string };
  /** Replacements used when a link carries `?for=Name`. */
  pitch: { clinician: string; ribbon: string };
  smallPrint: string;
}

const openDay = { open: '09:00', close: '18:00' };

export const site: Site = {
  name: 'Pearl & Poise Aesthetics',
  description: 'A sample website for a fictional physician-led aesthetics practice.',
  address: ['60 Linden Row, Suite\u00a03', 'Fairhaven'],
  phone: '(555) 555-0178',
  email: 'care@example.com',
  hours: { mon: null, tue: openDay, wed: openDay, thu: openDay, fri: openDay, sat: openDay, sun: null },
  hoursText: 'Tuesday to Saturday, 9 am to 6 pm',
  clinician: 'Dr. Imogen Vale',
  ribbon: {
    text: 'Sample site by Surabhi Gupta',
    ask: 'Want one for your practice?',
    email: 'surabhi@surabhigeo.com',
  },
  pitch: {
    clinician: 'Your lead clinician',
    ribbon: 'Concept for {name} by Surabhi Gupta. Not their official website.',
  },
  smallPrint:
    'Everything on this sample site is placeholder content, including the address, people, prices and treatment details. It is not medical advice, and it is for adults.',
};
