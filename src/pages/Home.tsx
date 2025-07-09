import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Mic, 
  Calendar, 
  Megaphone, 
  Star, 
  ExternalLink,
  Sun,
  Cloud,
  Sparkles
} from "lucide-react";
import { VoiceAvatar } from "@/components/VoiceAvatar";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

export const Home: React.FC = () => {
  const { toast } = useToast();
  const { language, t } = useLanguage();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleVoiceActivation = () => {
    setIsListening(!isListening);
    if (!isListening) {
      toast({
        title: "🎙️ सुन रहे हैं...",
        description: "अपना सवाल पूछिए या 'बंद करें' बोलिए",
      });
    } else {
      toast({
        title: "✅ रुक गए",
        description: "आवाज़ सुनना बंद कर दिया",
      });
    }
  };

  const todayHoliday = {
    name: "गांधी जयंती",
    type: "राष्ट्रीय अवकाश",
    date: "2 अक्टूबर"
  };

  const announcements = [
    {
      title: "PM-KISAN योजना का नया अपडेट",
      message: "अब किसान भाइयों को ₹6000 की जगह ₹8000 मिलेंगे",
      date: "2 घंटे पहले"
    },
    {
      title: "डिजिटल इंडिया मिशन",
      message: "नए डिजिटल सेवाओं का शुभारंभ",
      date: "5 घंटे पहले"
    }
  ];

  const quickLinks = [
    { name: "PM-KISAN", icon: "🌾", description: "किसान सम्मान निधि" },
    { name: "IRCTC", icon: "🚂", description: "रेल टिकट बुकिंग" },
    { name: "DigiLocker", icon: "📄", description: "डिजिटल दस्तावेज़" },
    { name: "Aadhaar", icon: "🆔", description: "आधार सेवाएं" }
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Voice Avatar Section */}
      <div className="text-center py-8">
        <VoiceAvatar isListening={isListening} />
        <h2 className={`text-2xl font-bold mt-4 mb-2 ${language === 'hi' ? 'font-devanagari' : ''}`}>
          {t('home.greeting')}
        </h2>
        <p className={`text-muted-foreground mb-6 ${language === 'hi' ? 'font-devanagari' : ''}`}>
          {t('home.voicePrompt')}
        </p>
        <Button 
          onClick={handleVoiceActivation}
          className={`nava-button-primary ${isListening ? 'animate-pulse' : ''}`}
          size="lg"
        >
          <Mic className="mr-2 h-5 w-5" />
          <span className={language === 'hi' ? 'font-devanagari' : ''}>
            {isListening ? t('home.listening') : t('home.askVoice')}
          </span>
        </Button>
      </div>

      {/* Today's Holiday */}
      {todayHoliday && (
        <Card className="nava-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold font-devanagari">आज का त्योहार</h3>
                  <p className="text-lg font-bold text-primary font-devanagari">{todayHoliday.name}</p>
                  <Badge variant="secondary" className="font-devanagari">{todayHoliday.type}</Badge>
                </div>
              </div>
              <Sun className="h-8 w-8 text-primary animate-glow" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Announcements */}
      <Card className="nava-card">
        <CardContent className="p-4">
          <div className="flex items-center mb-4">
            <Megaphone className="h-5 w-5 text-primary mr-2" />
            <h3 className="font-semibold font-devanagari">सरकारी घोषणाएं</h3>
          </div>
          <div className="space-y-3">
            {announcements.map((announcement, index) => (
              <div key={index} className="border-l-4 border-primary pl-4 py-2">
                <h4 className="font-medium font-devanagari">{announcement.title}</h4>
                <p className="text-sm text-muted-foreground font-devanagari">{announcement.message}</p>
                <span className="text-xs text-muted-foreground">{announcement.date}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* NAVA Recommends */}
      <Card className="nava-card">
        <CardContent className="p-4">
          <div className="flex items-center mb-4">
            <Star className="h-5 w-5 text-primary mr-2" />
            <h3 className="font-semibold font-devanagari">NAVA की सिफारिश</h3>
          </div>
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Sparkles className="h-6 w-6 text-primary mt-1" />
              <div>
                <h4 className="font-medium font-devanagari">आपके लिए खास</h4>
                <p className="text-sm text-muted-foreground font-devanagari mb-2">
                  आपकी प्रोफाइल के अनुसार ये योजनाएं आपके काम आ सकती हैं:
                </p>
                <ul className="text-sm space-y-1 font-devanagari">
                  <li>• PM किसान सम्मान निधि (किसानों के लिए)</li>
                  <li>• स्किल इंडिया प्रोग्राम (नई स्किल सीखें)</li>
                  <li>• आयुष्मान भारत (मुफ्त इलाज)</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Access Links */}
      <Card className="nava-card">
        <CardContent className="p-4">
          <div className="flex items-center mb-4">
            <ExternalLink className="h-5 w-5 text-primary mr-2" />
            <h3 className="font-semibold font-devanagari">त्वरित लिंक</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {quickLinks.map((link, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-auto p-4 flex flex-col items-center space-y-2 hover:bg-primary/5 transition-colors"
              >
                <span className="text-2xl">{link.icon}</span>
                <div className="text-center">
                  <div className="font-medium">{link.name}</div>
                  <div className="text-xs text-muted-foreground font-devanagari">{link.description}</div>
                </div>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weather & Time Widget */}
      <Card className="nava-card">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground font-devanagari">आज का मौसम</p>
              <div className="flex items-center space-x-2">
                <Cloud className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">28°C, साफ मौसम</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground font-devanagari">समय</p>
              <p className="font-mono text-lg font-bold">
                {currentTime.toLocaleTimeString('hi-IN')}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};