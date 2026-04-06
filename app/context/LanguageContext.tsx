// app/context/LanguageContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'mr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translations
const translations = {
  en: {
    'home': 'Home',
    'dashboard': 'Dashboard',
    'admin': 'Admin',
    'reports': 'Reports',
    'ecoClub': 'Eco-Club Tracker',
    'hero.title': 'Eco-Club Activity Tracker',
    'hero.subtitle': 'Government of Maharashtra | Mission LIFE Initiative',
    'hero.description': 'A comprehensive digital platform to monitor, track, and celebrate Eco-Club activities across all schools in Maharashtra.',
    'hero.cta': 'Get Started',
    'metrics.schools': 'Schools Implemented',
    'metrics.clubs': 'Active Eco-Clubs',
    'metrics.activities': 'Activities In Use',
    'metrics.students': 'Students Engaged',
    'gr.title': 'Government Resolution Framework',
    'gr.description': 'As per Government Resolution dated 08 February 2020, this platform proposes a unified digital system to track implementation of Eco-Club activities across all government, aided, and unaligned schools in Maharashtra.',
    'gr.objectives': 'Eco-Club Objectives',
    'gr.obj1': 'Develop environmental awareness among students',
    'gr.obj2': 'Promote sustainable habits and responsible behavior',
    'gr.obj3': 'Encourage participation in conservation activities',
    'gr.obj4': 'Connect students with local and global issues',
    'gr.obj5': 'Support Mission LIFE goals at school level',
    'activities.title': 'Mandated Activities (Monthly)',
    'activities.description': 'Each school must conduct at least one activity per month from the following categories:',
    'activity.tree': 'Tree Planting & Nurturing',
    'activity.water': 'Water Sensitization & Recycling',
    'activity.plastic': 'Plastic-Free Campaign',
    'activity.conservation': 'Water Conservation',
    'activity.energy': 'Energy Saving Practices',
    'activity.cleanliness': 'Cleanliness Drive',
    'activity.biodiversity': 'Biodiversity Awareness',
    'activity.nature': 'Nature Walk & Eco-Trails',
    'activity.environment': 'Environmental Day Celebrations',
    'activity.composting': 'Composting / Kitchen Garden',
    'plan.title': 'Implementation Plan',
    'plan.phase1.title': 'School Registration',
    'plan.phase1.desc': 'All schools register on the platform with UNESCO code, appoint Eco-Clubs coordinator, register student volunteers',
    'plan.phase2.title': 'Activity Logging',
    'plan.phase2.desc': 'Monthly activity submission with photos/reports, student participation tracking, activity categorization',
    'plan.phase3.title': 'Monitoring & Reporting',
    'plan.phase3.desc': 'Block-level officer dashboard, district-wide engagement reports, state-level analytics',
    'plan.phase4.title': 'Recognition & Scaling',
    'plan.phase4.desc': 'Best performing eco-clubs identification, awards, community involvement metrics',
    'preview.title': 'Built for Every Stakeholder',
    'preview.description': 'From school coordinators logging activities to state-level officers analyzing trends, the platform serves every level of the education hierarchy.',
    'preview.school': 'School Coordinators',
    'preview.school.desc': 'Log activities, upload photos, manage student volunteers, and track monthly compliance.',
    'preview.block': 'Block & District Officers',
    'preview.block.desc': 'Monitor eco-club implementation, view district analytics, and identify underperforming schools.',
    'preview.state': 'State Officials',
    'preview.state.desc': 'Access statewide analytics, generate reports, and recognize best-performing eco-clubs.',
    'cta.title': 'Ready to Implement Statewide?',
    'cta.description': 'This proposal outlines a complete digital framework for tracking Eco-Club activities as per the Government Resolution. Review the dashboards and analytics to see the platform in action.',
    'cta.button': 'View Full Dashboard',
    'cta.download': 'Download Proposal PDF',
    'footer.initiative': 'A Government of Maharashtra initiative under Mission LIFE to track and promote environmental activities in schools.',
    'footer.platform': 'Platform',
    'footer.resources': 'Resources',
    'footer.contact': 'Contact',
  },
  mr: {
    'home': 'मुख्यपृष्ठ',
    'dashboard': 'डॅशबोर्ड',
    'admin': 'प्रशासन',
    'reports': 'अहवाल',
    'ecoClub': 'इको-क्लब ट्रॅकर',
    'hero.title': 'इको-क्लब क्रियाकलाप ट्रॅकर',
    'hero.subtitle': 'महाराष्ट्र शासन | मिशन लाइफ उपक्रम',
    'hero.description': 'महाराष्ट्रातील सर्व शाळांमधील इको-क्लब क्रियाकलापांचे निरीक्षण, ट्रॅक आणि साजरे करण्यासाठी एक व्यापक डिजिटल प्लॅटफॉर्म.',
    'hero.cta': 'सुरू करा',
    'metrics.schools': 'शाळा लागू',
    'metrics.clubs': 'सक्रिय इको-क्लब',
    'metrics.activities': 'क्रियाकलाप वापरात',
    'metrics.students': 'विद्यार्थी सहभागी',
    'gr.title': 'शासन निर्णय फ्रेमवर्क',
    'gr.description': '८ फेब्रुवारी २०२० रोजीच्या शासन निर्णयानुसार, हे प्लॅटफॉर्म महाराष्ट्रातील सर्व शासकीय, अनुदानित आणि गैर-अनुदानित शाळांमधील इको-क्लब क्रियाकलापांच्या अंमलबजावणीचा मागोवा घेण्यासाठी एक एकीकृत डिजिटल प्रणाली प्रस्तावित करते.',
    'gr.objectives': 'इको-क्लब उद्दिष्टे',
    'gr.obj1': 'विद्यार्थ्यांमध्ये पर्यावरण जागरूकता विकसित करणे',
    'gr.obj2': 'शाश्वत सवयी आणि जबाबदार वर्तनास प्रोत्साहन देणे',
    'gr.obj3': 'संरक्षण क्रियाकलापांमध्ये सहभागास प्रोत्साहित करणे',
    'gr.obj4': 'विद्यार्थ्यांना स्थानिक आणि जागतिक मुद्द्यांशी जोडणे',
    'gr.obj5': 'शाळा स्तरावर मिशन लाइफ उद्दिष्टांना समर्थन देणे',
    'activities.title': 'अनिवार्य क्रियाकलाप (मासिक)',
    'activities.description': 'प्रत्येक शाळेने खालील श्रेणींमधून दरमहा किमान एक क्रियाकलाप आयोजित करणे आवश्यक आहे:',
    'activity.tree': 'वृक्षारोपण आणि संगोपन',
    'activity.water': 'पाणी संवेदनशीलता आणि पुनर्वापर',
    'activity.plastic': 'प्लास्टिक-मुक्त मोहीम',
    'activity.conservation': 'जलसंधारण',
    'activity.energy': 'ऊर्जा बचत पद्धती',
    'activity.cleanliness': 'स्वच्छता मोहीम',
    'activity.biodiversity': 'जैवविविधता जागरूकता',
    'activity.nature': 'निसर्ग भ्रमंती',
    'activity.environment': 'पर्यावरण दिन साजरा',
    'activity.composting': 'कंपोस्टिंग / भाजीपाला बाग',
    'plan.title': 'अंमलबजावणी योजना',
    'plan.phase1.title': 'शाळा नोंदणी',
    'plan.phase1.desc': 'युनेस्को कोडसह सर्व शाळांची प्लॅटफॉर्मवर नोंदणी, इको-क्लब समन्वयक नियुक्ती, विद्यार्थी स्वयंसेवक नोंदणी',
    'plan.phase2.title': 'क्रियाकलाप नोंदवणी',
    'plan.phase2.desc': 'फोटो/अहवालासह मासिक क्रियाकलाप सादरीकरण, विद्यार्थी सहभाग ट्रॅकिंग, क्रियाकलाप वर्गीकरण',
    'plan.phase3.title': 'निरीक्षण आणि अहवाल',
    'plan.phase3.desc': 'विभाग-स्तरीय अधिकारी डॅशबोर्ड, जिल्हास्तरीय सहभाग अहवाल, राज्यस्तरीय विश्लेषण',
    'plan.phase4.title': 'मान्यता आणि विस्तार',
    'plan.phase4.desc': 'उत्कृष्ट कामगिरी करणाऱ्या इको-क्लबची ओळख, पुरस्कार, समुदाय सहभाग मेट्रिक्स',
    'preview.title': 'प्रत्येक भागधारकासाठी निर्मित',
    'preview.description': 'शाळा समन्वयकांकडून क्रियाकलाप नोंदवण्यापासून ते राज्यस्तरीय अधिकाऱ्यांपर्यंत, हे प्लॅटफॉर्म शिक्षण पदानुक्रमाच्या प्रत्येक स्तराला सेवा देते.',
    'preview.school': 'शाळा समन्वयक',
    'preview.school.desc': 'क्रियाकलाप नोंदवा, फोटो अपलोड करा, विद्यार्थी स्वयंसेवक व्यवस्थापित करा आणि मासिक अनुपालन ट्रॅक करा.',
    'preview.block': 'विभाग आणि जिल्हा अधिकारी',
    'preview.block.desc': 'इको-क्लब अंमलबजावणीचे निरीक्षण करा, जिल्हा विश्लेषण पहा आणि कमी कामगिरी करणाऱ्या शाळा ओळखा.',
    'preview.state': 'राज्य अधिकारी',
    'preview.state.desc': 'राज्यव्यापी विश्लेषण, अहवाल तयार करा आणि उत्कृष्ट कामगिरी करणाऱ्या इको-क्लबला मान्यता द्या.',
    'cta.title': 'राज्यव्यापी अंमलबजावणीसाठी तयार आहात?',
    'cta.description': 'हा प्रस्ताव शासन निर्णयानुसार इको-क्लब क्रियाकलापांचा मागोवा घेण्यासाठी एक संपूर्ण डिजिटल फ्रेमवर्क स्पष्ट करतो. कृतीत प्लॅटफॉर्म पाहण्यासाठी डॅशबोर्ड आणि विश्लेषणाचे पुनरावलोकन करा.',
    'cta.button': 'संपूर्ण डॅशबोर्ड पहा',
    'cta.download': 'प्रस्ताव पीडीएफ डाउनलोड करा',
    'footer.initiative': 'शाळांमधील पर्यावरणीय क्रियाकलापांचा मागोवा घेण्यासाठी आणि प्रोत्साहन देण्यासाठी मिशन लाइफ अंतर्गत महाराष्ट्र शासनाचा उपक्रम.',
    'footer.platform': 'प्लॅटफॉर्म',
    'footer.resources': 'संसाधने',
    'footer.contact': 'संपर्क',
  }
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && (savedLang === 'en' || savedLang === 'mr')) {
      setLanguage(savedLang);
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};