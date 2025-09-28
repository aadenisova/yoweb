'use client';

import { useState, useEffect } from 'react';
import { getPoetryFiles, getPoetryContent } from '@/lib/markdown';

interface PoetrySectionProps {
  lang: 'en' | 'ru';
}

const translations = {
  en: {
    title: 'Poetry',
    readMore: 'Read more',
    readLess: 'Read less'
  },
  ru: {
    title: 'Поэзия',
    readMore: 'Читать далее',
    readLess: 'Свернуть'
  }
};

interface PoetryItem {
  filename: string;
  title: string;
  content: string;
  isExpanded: boolean;
}

export default function PoetrySection({ lang }: PoetrySectionProps) {
  const [poetryItems, setPoetryItems] = useState<PoetryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const t = translations[lang];

  useEffect(() => {
    const loadPoetry = async () => {
      try {
        const files = getPoetryFiles();
        const items = await Promise.all(
          files.map(async (filename) => {
            const { content, title } = await getPoetryContent(filename);
            return {
              filename,
              title,
              content,
              isExpanded: false
            };
          })
        );
        setPoetryItems(items);
      } catch (error) {
        console.error('Error loading poetry:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPoetry();
  }, []);

  const toggleExpanded = (filename: string) => {
    setPoetryItems(prev =>
      prev.map(item =>
        item.filename === filename
          ? { ...item, isExpanded: !item.isExpanded }
          : item
      )
    );
  };

  const formatPoetryContent = (content: string) => {
    return content.split('\n').map((line, index) => {
      if (line.trim() === '') {
        return <br key={index} />;
      }
      return (
        <span key={index} className="block">
          {line}
        </span>
      );
    });
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-semibold text-black mb-8">{t.title}</h2>
        <div className="text-center text-gray-600">Loading...</div>
      </div>
    );
  }

  if (poetryItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-semibold text-black mb-8">{t.title}</h2>
        <div className="text-center text-gray-600">No poetry available.</div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-2xl font-semibold text-black mb-8">{t.title}</h2>
      
      <div className="space-y-8">
        {poetryItems.map((item) => (
          <div key={item.filename} className="border-b border-gray-200 pb-8 last:border-b-0">
            <div className="mb-4">
              <h3 className="text-lg font-medium text-black mb-2">{item.title}</h3>
              <div className="text-gray-700 leading-relaxed">
                {formatPoetryContent(item.content)}
              </div>
            </div>
            
            {item.content.length > 200 && (
              <button
                onClick={() => toggleExpanded(item.filename)}
                className="text-sm text-gray-600 hover:text-black transition-colors duration-200 underline"
              >
                {item.isExpanded ? t.readLess : t.readMore}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
