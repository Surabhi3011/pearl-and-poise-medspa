import type { AreaId } from './areas';

export type Recovery = 'none' | 'a day or so' | 'several days';

export interface Treatment {
  slug: string;
  name: string;
  summary: string;
  concerns: string[];
  areas: AreaId[];
  visitMinutes: [number, number];
  recovery: Recovery;
  timeline: { day: number; title: string; text: string }[];
  /** Whole US dollars, sample. */
  fromPrice: number;
  /** When to consider something else. */
  notFor: string;
  review: 'sample' | 'clinician-approved';
}

/** Every minute, recovery and price below is a placeholder, not clinical information. */
export const treatments: Treatment[] = [
  {
    slug: 'wrinkle-relaxer',
    name: 'Wrinkle relaxer',
    summary: 'Small injections that soften the movement behind expression lines.',
    concerns: ['frown-lines', 'brow-lines', 'smile-lines'],
    areas: ['forehead', 'eyes'],
    visitMinutes: [15, 30],
    recovery: 'none',
    timeline: [
      { day: 0, title: 'Small raised dots', text: 'They usually settle within the hour. Most people go straight back to their day.' },
      { day: 1, title: 'Work as usual', text: 'You may see a small bruise. Nothing has changed in your expression yet.' },
      { day: 3, title: 'First changes', text: 'Some people begin to notice less movement.' },
      { day: 7, title: 'Settling', text: 'The change is easier to see, and may still be uneven while it settles.' },
      { day: 14, title: 'Review visit', text: 'A sensible time to look at it together.' },
    ],
    fromPrice: 240,
    notFor: 'If the lines are there when your face is at rest, a skin treatment may be worth discussing instead.',
    review: 'sample',
  },
  {
    slug: 'dermal-filler',
    name: 'Dermal filler',
    summary: 'A gel placed under the skin to add shape or support.',
    concerns: ['volume', 'definition'],
    areas: ['cheeks', 'lips', 'jaw'],
    visitMinutes: [30, 60],
    recovery: 'several days',
    timeline: [
      { day: 0, title: 'Swelling starts', text: 'The area can feel firm and look fuller than it will later.' },
      { day: 1, title: 'Often the most swollen day', text: 'Many people plan a quiet day, especially after a lip visit.' },
      { day: 3, title: 'Easing', text: 'Swelling is going down. Bruises may be changing colour.' },
      { day: 7, title: 'Mostly settled', text: 'It feels softer and more like part of you.' },
      { day: 14, title: 'Review visit', text: 'Now the shape can be judged fairly.' },
    ],
    fromPrice: 650,
    notFor: 'If you have an event within two weeks, or you are still deciding, waiting is a good choice.',
    review: 'sample',
  },
  {
    slug: 'light-peel',
    name: 'Light chemical peel',
    summary: 'A solution that loosens the outermost layer of skin so it sheds.',
    concerns: ['tone', 'texture', 'marks'],
    areas: ['forehead', 'cheeks', 'jaw', 'skin'],
    visitMinutes: [30, 45],
    recovery: 'several days',
    timeline: [
      { day: 0, title: 'Pink and warm', text: 'Similar to mild sunburn for a few hours.' },
      { day: 1, title: 'Tight', text: 'Skin can feel dry. Work is usually fine, with sunscreen.' },
      { day: 3, title: 'Flaking', text: 'This is often the most visible day. Let it shed without picking.' },
      { day: 7, title: 'Quieter', text: 'Most flaking has finished.' },
      { day: 14, title: 'Back to routine', text: 'Usual products can often return, if your clinician agrees.' },
    ],
    fromPrice: 150,
    notFor: 'If you spend most days in strong sun, another season may suit you better.',
    review: 'sample',
  },
  {
    slug: 'microneedling',
    name: 'Microneedling',
    summary: 'Very fine needles that prompt the skin to repair itself.',
    concerns: ['texture', 'marks', 'fine-lines'],
    areas: ['forehead', 'cheeks', 'jaw', 'neck', 'skin'],
    visitMinutes: [45, 60],
    recovery: 'a day or so',
    timeline: [
      { day: 0, title: 'Red and warm', text: 'Plan to go home afterwards and leave make-up off.' },
      { day: 1, title: 'Still pink', text: 'Many people work from home or go in without make-up.' },
      { day: 3, title: 'A little rough', text: 'Skin can feel dry, like fine sandpaper.' },
      { day: 7, title: 'Calm', text: 'The surface has usually settled.' },
      { day: 14, title: 'Too early to judge', text: 'Any change in texture is gradual and takes longer than two weeks.' },
    ],
    fromPrice: 275,
    notFor: 'If you have an active breakout, it is usually better to calm that first.',
    review: 'sample',
  },
  {
    slug: 'light-therapy',
    name: 'Light therapy for uneven tone',
    summary: 'Short pulses of light aimed at patches of extra colour.',
    concerns: ['tone'],
    areas: ['forehead', 'cheeks', 'neck', 'skin'],
    visitMinutes: [20, 30],
    recovery: 'several days',
    timeline: [
      { day: 0, title: 'Warm', text: 'Darker patches can look darker at first.' },
      { day: 1, title: 'More noticeable', text: 'Patches may stand out more than before. Work is usually fine.' },
      { day: 3, title: 'Fine, dark flecks', text: 'They sit on the surface and come away by themselves.' },
      { day: 7, title: 'Clearing', text: 'Many flecks have gone.' },
      { day: 14, title: 'Review visit', text: 'Time to decide together whether another visit makes sense.' },
    ],
    fromPrice: 300,
    notFor: 'It does not suit every skin tone or a recent tan. Your clinician should check both first.',
    review: 'sample',
  },
  {
    slug: 'laser-hair-reduction',
    name: 'Laser hair reduction',
    summary: 'Light energy that slows regrowth, over a series of visits.',
    concerns: ['hair'],
    areas: ['lips', 'jaw', 'neck'],
    visitMinutes: [15, 30],
    recovery: 'a day or so',
    timeline: [
      { day: 0, title: 'Warm and slightly bumpy', text: 'This often fades the same day.' },
      { day: 1, title: 'Work as usual', text: 'Keep the area cool and out of the sun.' },
      { day: 3, title: 'Settled', text: 'Skin usually looks like itself again.' },
      { day: 7, title: 'Hairs loosening', text: 'What looks like regrowth is often hair on its way out.' },
      { day: 14, title: 'A smoother stretch', text: 'New growth is still expected. That is why visits come in a series.' },
    ],
    fromPrice: 120,
    notFor: 'Very fair or grey hair often responds less. Ask about other options.',
    review: 'sample',
  },
  {
    slug: 'hydrating-facial',
    name: 'Hydrating facial',
    summary: 'A cleanse, gentle exfoliation and moisture, with no needles.',
    concerns: ['dryness'],
    areas: ['cheeks', 'neck', 'skin'],
    visitMinutes: [45, 60],
    recovery: 'none',
    timeline: [
      { day: 0, title: 'Fresh, sometimes pink', text: 'You can go back to work, or out to dinner.' },
      { day: 1, title: 'Comfortable', text: 'Skin often feels softer today.' },
      { day: 3, title: 'Normal routine', text: 'Nothing special to do.' },
      { day: 7, title: 'Fading', text: 'The extra softness starts to wear off.' },
      { day: 14, title: 'Back to your usual', text: 'What you use at home now matters more than the visit.' },
    ],
    fromPrice: 140,
    notFor: 'If dryness keeps returning, a skincare plan may help more than repeat visits.',
    review: 'sample',
  },
  {
    slug: 'skincare-plan',
    name: 'Medical skincare plan',
    summary: 'A short routine chosen for your skin, with a check-in later.',
    concerns: ['tone', 'texture', 'marks', 'fine-lines', 'dryness'],
    areas: ['forehead', 'eyes', 'cheeks', 'jaw', 'neck', 'skin'],
    visitMinutes: [20, 30],
    recovery: 'none',
    timeline: [
      { day: 0, title: 'Leave with a written plan', text: 'Usually a few products, and what to stop using.' },
      { day: 1, title: 'Start slowly', text: 'One new product at a time.' },
      { day: 3, title: 'Watch and wait', text: 'Some dryness can happen. Tell us if it stings.' },
      { day: 7, title: 'Finding a rhythm', text: 'Add the next step if your skin is comfortable.' },
      { day: 14, title: 'Early days', text: 'Skin changes slowly. We usually check in after several weeks.' },
    ],
    fromPrice: 90,
    notFor: 'If you already have a routine that works, you may not need this at all.',
    review: 'sample',
  },
];
