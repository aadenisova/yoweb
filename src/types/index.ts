export interface ContactInfo {
  github: string;
  email: string;
}

export interface BioData {
  education: string[];
  work: string[];
}

export interface ContentData {
  title: string;
  content: string;
  date?: string;
}

export interface PoetryData extends ContentData {
  images?: string[];
}

export interface Language {
  code: 'en' | 'ru';
  name: string;
  flag: string;
}
