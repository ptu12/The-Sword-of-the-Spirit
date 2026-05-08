export interface BibleVerse {
  book_id: string;
  book_name: string;
  chapter: number;
  verse: number;
  text: string;
}

export interface BibleChapter {
  reference: string;
  verses: BibleVerse[];
  text: string;
  translation_id: string;
  translation_name: string;
  translation_note: string;
}

export interface ReadingPlan {
  id: string;
  title: string;
  description: string;
  durationDays: number;
  tasks: ReadingTask[];
}

export interface ReadingTask {
  day: number;
  reference: string; // e.g. "John 1-3"
}

export interface Devotional {
  id: string;
  date: string;
  passage: string;
  title: string;
  reflection: string;
  prayer: string;
  imageUrl?: string;
}

export interface UserProgress {
  completedChapters: string[]; // e.g. ["John 1", "John 2"]
  activePlanId?: string;
  planProgress: Record<string, number>; // planId -> currentDay
  favorites: string[]; // references
}
