'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import ContactForm from '@/components/ContactForm';
import PoetrySection from '@/components/PoetrySection';
import { getContactInfo, getBioData, getDescription } from '@/lib/markdown';
import { ContactInfo, BioData, Language } from '@/types';

export default function Home() {
  const [currentLang, setCurrentLang] = useState<Language>({ code: 'en', name: 'English', flag: '🇺🇸' });
  const [contactInfo, setContactInfo] = useState<ContactInfo>({ github: '', email: '' });
  const [bioData, setBioData] = useState<BioData>({ education: [], work: [] });
  const [description, setDescription] = useState<string>('');
  const [loading, setLoading] = useState(true);

  const translations = {
    en: {
      about: 'About',
      education: 'Education',
      work: 'Work Experience',
      poetry: 'Poetry',
      contact: 'Contact'
    },
    ru: {
      about: 'О себе',
      education: 'Образование',
      work: 'Опыт работы',
      poetry: 'Поэзия',
      contact: 'Контакты'
    }
  };

  const t = translations[currentLang.code];

  useEffect(() => {
    const loadData = async () => {
      try {
        const contact = getContactInfo(currentLang.code);
        const bio = getBioData(currentLang.code);
        const desc = getDescription(currentLang.code);
        
        setContactInfo(contact);
        setBioData(bio);
        setDescription(desc);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [currentLang.code]);

  const handleLanguageChange = (lang: Language) => {
    setCurrentLang(lang);
    setLoading(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header 
          contactInfo={contactInfo} 
          currentLang={currentLang} 
          onLanguageChange={handleLanguageChange} 
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center text-gray-600">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header 
        contactInfo={contactInfo} 
        currentLang={currentLang} 
        onLanguageChange={handleLanguageChange} 
      />
      
      <main>
        {/* Hero Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-black mb-6">
              Alexandra Denisova
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {description}
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-200">
          <h2 className="text-2xl font-semibold text-black mb-8">{t.about}</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Education */}
            <div>
              <h3 className="text-lg font-medium text-black mb-4">{t.education}</h3>
              <ul className="space-y-2">
                {bioData.education.map((item, index) => (
                  <li key={index} className="text-gray-700">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Work Experience */}
            <div>
              <h3 className="text-lg font-medium text-black mb-4">{t.work}</h3>
              <ul className="space-y-2">
                {bioData.work.map((item, index) => (
                  <li key={index} className="text-gray-700">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Poetry Section */}
        <PoetrySection lang={currentLang.code} />

        {/* Contact Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-gray-200">
          <ContactForm contactInfo={contactInfo} lang={currentLang.code} />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600">
            <p>&copy; 2025 Alexandra Denisova. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
