
export type ContentType = 'text' | 'phrase-list' | 'alphabet-group' | 'info-box' | 'exercise-zone' | 'hero';

export interface Phrase {
  polish: string;
  english: string;
  note?: string;
  examples?: string[];
}

export interface AlphabetGroup {
  title: string;
  description: string;
  letters: {
    symbol: string;
    description: string;
    examples: string[];
  }[];
}

export interface ContentBlock {
  type: ContentType;
  title?: string;
  body?: string;
  phrases?: Phrase[];
  alphabet?: AlphabetGroup;
  variant?: 'tip' | 'key' | 'standard';
}

export interface Lesson {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface CourseData {
  modules: Module[];
}
