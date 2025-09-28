import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const contentDirectory = path.join(process.cwd(), 'content');

export async function getMarkdownContent(filename: string) {
  const fullPath = path.join(contentDirectory, filename);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  const processedContent = await remark()
    .use(html)
    .process(content);
  
  return {
    content: processedContent.toString(),
    data,
  };
}

export function getContactInfo(lang: 'en' | 'ru' = 'en'): { github: string; email: string } {
  const filename = lang === 'ru' ? 'contacts_ru.md' : 'contacts_en.md';
  const fullPath = path.join(contentDirectory, filename);
  
  if (!fs.existsSync(fullPath)) {
    return { github: '', email: '' };
  }
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const lines = fileContents.split('\n').filter(line => line.trim());
  
  const contactInfo: { github: string; email: string } = { github: '', email: '' };
  
  lines.forEach(line => {
    if (line.startsWith('github:')) {
      contactInfo.github = line.replace('github:', '').trim();
    } else if (line.startsWith('email:')) {
      contactInfo.email = line.replace('email:', '').trim();
    }
  });
  
  return contactInfo;
}

export function getBioData(lang: 'en' | 'ru' = 'en') {
  const filename = lang === 'ru' ? 'Bio_ru.md' : 'Bio_en.md';
  const fullPath = path.join(contentDirectory, filename);
  
  if (!fs.existsSync(fullPath)) {
    return { education: [], work: [] };
  }
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const lines = fileContents.split('\n').filter(line => line.trim());
  
  const bioData = { education: [] as string[], work: [] as string[] };
  let currentSection = '';
  
  lines.forEach(line => {
    if (line.toLowerCase().includes('education') || line.toLowerCase().includes('обучение')) {
      currentSection = 'education';
    } else if (line.toLowerCase().includes('job') || line.toLowerCase().includes('работа')) {
      currentSection = 'work';
    } else if (line.trim() && currentSection) {
      bioData[currentSection as keyof typeof bioData].push(line.trim());
    }
  });
  
  return bioData;
}

export function getDescription(lang: 'en' | 'ru' = 'en'): string {
  const filename = lang === 'ru' ? 'Description_ru.md' : 'Description_en.md';
  const fullPath = path.join(contentDirectory, filename);
  
  if (!fs.existsSync(fullPath)) {
    return '';
  }
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  return fileContents.trim();
}

export function getPoetryFiles(): string[] {
  const poetryDir = path.join(contentDirectory, 'poetry');
  
  if (!fs.existsSync(poetryDir)) {
    return [];
  }
  
  const files = fs.readdirSync(poetryDir)
    .filter(file => file.endsWith('.md') && !file.startsWith('common_description'))
    .map(file => file.replace('.md', ''));
  
  return files;
}

export async function getPoetryContent(filename: string): Promise<{ content: string; title: string }> {
  const fullPath = path.join(contentDirectory, 'poetry', `${filename}.md`);
  
  if (!fs.existsSync(fullPath)) {
    return { content: '', title: filename };
  }
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const lines = fileContents.split('\n');
  
  // First non-empty line is usually the title
  const title = lines.find(line => line.trim())?.trim() || filename;
  const content = fileContents;
  
  return { content, title };
}
