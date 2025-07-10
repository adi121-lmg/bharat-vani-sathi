import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'hi' | 'en' | 'ta' | 'te' | 'bn' | 'gu' | 'kn' | 'ml' | 'mr' | 'or' | 'pa' | 'as' | 'ur';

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
    'toast.logoutDesc': 'धन्यवाद, NAVA का उपयोग करने के लिए',
    
    // Language Names
    'lang.hi': 'हिंदी',
    'lang.en': 'English',
    'lang.ta': 'தமிழ்',
    'lang.te': 'తెలుగు',
    'lang.bn': 'বাংলা',
    'lang.gu': 'ગુજરાતી',
    'lang.kn': 'ಕನ್ನಡ',
    'lang.ml': 'മലയാളം',
    'lang.mr': 'मराठी',
    'lang.or': 'ଓଡ଼ିଆ',
    'lang.pa': 'ਪੰਜਾਬੀ',
    'lang.as': 'অসমীয়া',
    'lang.ur': 'اردو'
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
    'toast.logoutDesc': 'Thank you for using NAVA',
    
    // Language Names  
    'lang.hi': 'Hindi',
    'lang.en': 'English',
    'lang.ta': 'Tamil',
    'lang.te': 'Telugu',
    'lang.bn': 'Bengali',
    'lang.gu': 'Gujarati',
    'lang.kn': 'Kannada',
    'lang.ml': 'Malayalam',
    'lang.mr': 'Marathi',
    'lang.or': 'Odia',
    'lang.pa': 'Punjabi',
    'lang.as': 'Assamese',
    'lang.ur': 'Urdu'
  },
  // Adding basic translations for other Indian languages
  ta: {
    'nav.home': 'முகப்பு',
    'nav.ask': 'கேள்',
    'nav.jobs': 'வேலைகள்',
    'nav.schemes': 'திட்டங்கள்',
    'nav.govt': 'அரசு',
    'nav.profile': 'சுயவிவரம்',
    'home.greeting': 'இன்று நான் எப்படி உதவ முடியும்? 🙏',
    'home.askVoice': 'குரலில் கேளுங்கள்',
    'lang.ta': 'தமிழ்',
    'lang.en': 'English',
    'lang.hi': 'हिंदी'
  },
  te: {
    'nav.home': 'హోమ్',
    'nav.ask': 'అడుగు',
    'nav.jobs': 'ఉద్యోగాలు',
    'nav.schemes': 'పథకాలు',
    'nav.govt': 'ప్రభుత్వం',
    'nav.profile': 'ప్రొఫైల్',
    'home.greeting': 'ఈరోజు నేను ఎలా సహాయం చేయగలను? 🙏',
    'home.askVoice': 'వాయిస్‌తో అడుగండి',
    'lang.te': 'తెలుగు',
    'lang.en': 'English',
    'lang.hi': 'हिंदी'
  },
  bn: {
    'nav.home': 'হোম',
    'nav.ask': 'জিজ্ঞাসা',
    'nav.jobs': 'চাকরি',
    'nav.schemes': 'প্রকল্প',
    'nav.govt': 'সরকার',
    'nav.profile': 'প্রোফাইল',
    'home.greeting': 'আজ আমি কীভাবে সাহায্য করতে পারি? 🙏',
    'home.askVoice': 'কণ্ঠস্বরে জিজ্ঞাসা করুন',
    'lang.bn': 'বাংলা',
    'lang.en': 'English',
    'lang.hi': 'हिंदी'
  },
  gu: {
    'nav.home': 'હોમ',
    'nav.ask': 'પૂછો',
    'nav.jobs': 'નોકરીઓ',
    'nav.schemes': 'યોજનાઓ',
    'nav.govt': 'સરકાર',
    'nav.profile': 'પ્રોફાઇલ',
    'home.greeting': 'આજે હું કેવી રીતે મદદ કરી શકું? 🙏',
    'home.askVoice': 'અવાજ સાથે પૂછો',
    'lang.gu': 'ગુજરાતી',
    'lang.en': 'English',
    'lang.hi': 'हिंदी'
  },
  kn: {
    'nav.home': 'ಮನೆ',
    'nav.ask': 'ಕೇಳಿ',
    'nav.jobs': 'ಉದ್ಯೋಗಗಳು',
    'nav.schemes': 'ಯೋಜನೆಗಳು',
    'nav.govt': 'ಸರ್ಕಾರ',
    'nav.profile': 'ಪ್ರೊಫೈಲ್',
    'home.greeting': 'ಇಂದು ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು? 🙏',
    'home.askVoice': 'ಧ್ವನಿಯೊಂದಿಗೆ ಕೇಳಿ',
    'lang.kn': 'ಕನ್ನಡ',
    'lang.en': 'English',
    'lang.hi': 'हिंदी'
  },
  ml: {
    'nav.home': 'ഹോം',
    'nav.ask': 'ചോദിക്കുക',
    'nav.jobs': 'ജോലികൾ',
    'nav.schemes': 'പദ്ധതികൾ',
    'nav.govt': 'സർക്കാർ',
    'nav.profile': 'പ്രൊഫൈൽ',
    'home.greeting': 'ഇന്ന് എനിക്ക് എങ്ങനെ സഹായിക്കാം? 🙏',
    'home.askVoice': 'ശബ്ദത്തിൽ ചോദിക്കുക',
    'lang.ml': 'മലയാളം',
    'lang.en': 'English',
    'lang.hi': 'हिंदी'
  },
  mr: {
    'nav.home': 'मुख्यपृष्ठ',
    'nav.ask': 'विचारा',
    'nav.jobs': 'नोकऱ्या',
    'nav.schemes': 'योजना',
    'nav.govt': 'सरकार',
    'nav.profile': 'प्रोफाइल',
    'home.greeting': 'आज मी कशी मदत करू शकतो? 🙏',
    'home.askVoice': 'आवाजाने विचारा',
    'lang.mr': 'मराठी',
    'lang.en': 'English',
    'lang.hi': 'हिंदी'
  },
  or: {
    'nav.home': 'ମୁଖ୍ୟପୃଷ୍ଠା',
    'nav.ask': 'ପଚାରନ୍ତୁ',
    'nav.jobs': 'ଚାକିରି',
    'nav.schemes': 'ଯୋଜନା',
    'nav.govt': 'ସରକାର',
    'nav.profile': 'ପ୍ରୋଫାଇଲ୍',
    'home.greeting': 'ଆଜି ମୁଁ କିପରି ସାହାଯ୍ୟ କରିପାରିବି? 🙏',
    'home.askVoice': 'ସ୍ୱରରେ ପଚାରନ୍ତୁ',
    'lang.or': 'ଓଡ଼ିଆ',
    'lang.en': 'English',
    'lang.hi': 'हिंदी'
  },
  pa: {
    'nav.home': 'ਮੁੱਖ ਪੰਨਾ',
    'nav.ask': 'ਪੁੱਛੋ',
    'nav.jobs': 'ਨੌਕਰੀਆਂ',
    'nav.schemes': 'ਯੋਜਨਾਵਾਂ',
    'nav.govt': 'ਸਰਕਾਰ',
    'nav.profile': 'ਪ੍ਰੋਫਾਈਲ',
    'home.greeting': 'ਅੱਜ ਮੈਂ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ? 🙏',
    'home.askVoice': 'ਆਵਾਜ਼ ਨਾਲ ਪੁੱਛੋ',
    'lang.pa': 'ਪੰਜਾਬੀ',
    'lang.en': 'English',
    'lang.hi': 'हिंदी'
  },
  as: {
    'nav.home': 'মূল পৃষ্ঠা',
    'nav.ask': 'সোধক',
    'nav.jobs': 'চাকৰি',
    'nav.schemes': 'আঁচনি',
    'nav.govt': 'চৰকাৰ',
    'nav.profile': 'প্ৰফাইল',
    'home.greeting': 'আজি মই কেনেকৈ সহায় কৰিব পাৰোঁ? 🙏',
    'home.askVoice': 'কণ্ঠৰে সোধক',
    'lang.as': 'অসমীয়া',
    'lang.en': 'English',
    'lang.hi': 'हिंदी'
  },
  ur: {
    'nav.home': 'ہوم',
    'nav.ask': 'پوچھیں',
    'nav.jobs': 'ملازمت',
    'nav.schemes': 'اسکیمز',
    'nav.govt': 'حکومت',
    'nav.profile': 'پروفائل',
    'home.greeting': 'آج میں کیسے مدد کر سکتا ہوں؟ 🙏',
    'home.askVoice': 'آواز سے پوچھیں',
    'lang.ur': 'اردو',
    'lang.en': 'English',
    'lang.hi': 'हिंदी'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('hi');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('nava-language') as Language;
    if (savedLanguage && Object.keys(translations).includes(savedLanguage)) {
      setLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('nava-language', lang);
  };

  const t = (key: string): string => {
    const langTranslations = translations[language] || translations.hi;
    return langTranslations[key as keyof typeof langTranslations] || translations.en[key as keyof typeof translations.en] || key;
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