import { ReadingPlan } from './types';

export const INITIAL_PLANS: ReadingPlan[] = [
  {
    id: 'bible-in-year',
    title: 'Bible in a Year',
    description: 'A comprehensive journey through the entire Bible in 365 days.',
    durationDays: 365,
    tasks: [] // In a real app, this would be a full list. I'll mock a few days.
  },
  {
    id: 'gospels-30',
    title: 'The Gospels in 30 Days',
    description: 'Focus on the life and teachings of Jesus through Matthew, Mark, Luke, and John.',
    durationDays: 30,
    tasks: [
      { day: 1, reference: "Matthew 1-2" },
      { day: 2, reference: "Matthew 3-4" },
      { day: 3, reference: "Matthew 5-7" },
      { day: 4, reference: "Matthew 8-9" },
      { day: 5, reference: "Matthew 10-12" },
      // ...
    ]
  },
  {
    id: 'psalms-peace',
    title: 'Psalms for Peace',
    description: 'A 7-day plan finding comfort and strength in the book of Psalms.',
    durationDays: 7,
    tasks: [
      { day: 1, reference: "Psalm 23" },
      { day: 2, reference: "Psalm 91" },
      { day: 3, reference: "Psalm 46" },
      { day: 4, reference: "Psalm 121" },
      { day: 5, reference: "Psalm 27" },
      { day: 6, reference: "Psalm 34" },
      { day: 7, reference: "Psalm 139" },
    ]
  }
];
