import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'hi' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  hi: {
    // Navigation
    'nav.home': 'होम',
    'nav.ask': 'पूछें', 
    'nav.jobs': 'नौकरी',
    'nav.schemes': 'योजना',
    'nav.govt': 'सरकार',
    'nav.profile': 'प्रोफाइल',
    
    // Common
    'common.search': 'खोजें...',
    'common.save': 'सेव करें',
    'common.cancel': 'रद्द करें',
    'common.edit': 'एडिट करें',
    'common.close': 'बंद करें',
    'common.apply': 'आवेदन करें',
    'common.viewDetails': 'विस्तार देखें',
    
    // Home Page
    'home.greeting': 'आज मैं कैसे मदद करूं? 🙏',
    'home.voicePrompt': 'अपनी आवाज़ में पूछिए या टाइप करें',
    'home.askVoice': 'आवाज़ से पूछें',
    'home.listening': 'सुन रहे हैं...',
    'home.todayHoliday': 'आज का त्योहार',
    'home.announcements': 'सरकारी घोषणाएं',
    'home.recommendations': 'NAVA की सिफारिश',
    'home.quickLinks': 'त्वरित लिंक',
    
    // Profile
    'profile.title': 'मेरी प्रोफाइल 👤',
    'profile.subtitle': 'आपकी व्यक्तिगत जानकारी और सेटिंग्स',
    'profile.name': 'नाम',
    'profile.occupation': 'व्यवसाय',
    'profile.email': 'ईमेल',
    'profile.phone': 'फोन नंबर',
    'profile.location': 'स्थान',
    'profile.language': 'भाषा',
    'profile.recentQueries': 'हाल के सवाल',
    'profile.savedSchemes': 'सेव की गई योजनाएं',
    'profile.settings': 'सेटिंग्स',
    'profile.account': 'खाता',
    'profile.logout': 'लॉगआउट',
    
    // Settings
    'settings.notifications': 'नोटिफिकेशन सेटिंग्स',
    'settings.language': 'भाषा बदलें',
    'settings.privacy': 'प्राइवेसी सेटिंग्स',
    'settings.contact': 'हमसे संपर्क करें',
    'settings.help': 'सहायता केंद्र',
    
    // Toast Messages
    'toast.profileUpdated': '✅ प्रोफाइल अपडेट हो गई',
    'toast.profileUpdatedDesc': 'आपकी जानकारी सफलतापूर्वक सेव हो गई है',
    'toast.languageChanged': '🌐 भाषा बदल गई',
    'toast.languageChangedDesc': 'इंटरफेस अब {} में दिखाई देगा',
    'toast.logout': '👋 लॉगआउट हो गए',
    'toast.logoutDesc': 'धन्यवाद, NAVA का उपयोग करने के लिए'
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.ask': 'Ask',
    'nav.jobs': 'Jobs', 
    'nav.schemes': 'Schemes',
    'nav.govt': 'Government',
    'nav.profile': 'Profile',
    
    // Common
    'common.search': 'Search...',
    'common.save': 'Save',
    'common.cancel': 'Cancel', 
    'common.edit': 'Edit',
    'common.close': 'Close',
    'common.apply': 'Apply',
    'common.viewDetails': 'View Details',
    
    // Home Page
    'home.greeting': 'How can I help you today? 🙏',
    'home.voicePrompt': 'Ask with your voice or type',
    'home.askVoice': 'Ask with Voice',
    'home.listening': 'Listening...',
    'home.todayHoliday': "Today's Holiday",
    'home.announcements': 'Government Announcements',
    'home.recommendations': 'NAVA Recommends',
    'home.quickLinks': 'Quick Links',
    
    // Profile
    'profile.title': 'My Profile 👤',
    'profile.subtitle': 'Your personal information and settings',
    'profile.name': 'Name',
    'profile.occupation': 'Occupation',
    'profile.email': 'Email',
    'profile.phone': 'Phone Number',
    'profile.location': 'Location',
    'profile.language': 'Language',
    'profile.recentQueries': 'Recent Queries',
    'profile.savedSchemes': 'Saved Schemes',
    'profile.settings': 'Settings',
    'profile.account': 'Account',
    'profile.logout': 'Logout',
    
    // Settings
    'settings.notifications': 'Notification Settings',
    'settings.language': 'Change Language',
    'settings.privacy': 'Privacy Settings',
    'settings.contact': 'Contact Us',
    'settings.help': 'Help Center',
    
    // Toast Messages
    'toast.profileUpdated': '✅ Profile Updated',
    'toast.profileUpdatedDesc': 'Your information has been saved successfully',
    'toast.languageChanged': '🌐 Language Changed',
    'toast.languageChangedDesc': 'Interface will now appear in {}',
    'toast.logout': '👋 Logged Out',
    'toast.logoutDesc': 'Thank you for using NAVA'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('hi');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('nava-language') as Language;
    if (savedLanguage && (savedLanguage === 'hi' || savedLanguage === 'en')) {
      setLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('nava-language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};