import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  Briefcase,
  Languages,
  Settings,
  History,
  Bookmark,
  LogOut,
  Edit,
  Camera,
  Bell,
  Shield
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { SettingsDialog } from "@/components/SettingsDialog";

export const Profile: React.FC = () => {
  const { toast } = useToast();
  const { language, t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<'notifications' | 'language' | 'privacy' | 'help'>('notifications');
  const [profile, setProfile] = useState({
    name: 'आदित्य शर्मा',
    email: 'aditya.sharma@email.com',
    phone: '+91 9876543210',
    location: 'गुरुग्राम, हरियाणा',
    occupation: 'किसान',
    language: 'हिंदी',
    avatar: '/placeholder-avatar.jpg'
  });

  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: t('toast.profileUpdated'),
      description: t('toast.profileUpdatedDesc'),
    });
  };

  const handleLogout = () => {
    toast({
      title: t('toast.logout'),
      description: t('toast.logoutDesc'),
    });
  };

  const openSettings = (tab: 'notifications' | 'language' | 'privacy' | 'help') => {
    setSettingsTab(tab);
    setSettingsOpen(true);
  };

  const recentQueries = [
    { question: "PM-KISAN योजना क्या है?", date: "आज", time: "2:30 PM" },
    { question: "सरकारी नौकरी कैसे पाएं?", date: "कल", time: "10:15 AM" },
    { question: "आधार कार्ड कैसे बनाएं?", date: "2 दिन पहले", time: "4:45 PM" }
  ];

  const savedSchemes = [
    { name: "PM-KISAN सम्मान निधि", category: "किसान" },
    { name: "आयुष्मान भारत योजना", category: "स्वास्थ्य" },
    { name: "PM आवास योजना", category: "आवास" }
  ];

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className={`text-3xl font-bold nava-gradient-text mb-2 ${language === 'hi' ? 'font-devanagari' : ''}`}>
          {t('profile.title')}
        </h1>
        <p className={`text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
          {t('profile.subtitle')}
        </p>
      </div>

      {/* Profile Card */}
      <Card className="nava-card mb-6">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-glow rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-foreground font-devanagari">
                    {profile.name.split(' ')[0][0]}
                  </span>
                </div>
                <Button 
                  size="icon" 
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full"
                  disabled={!isEditing}
                >
                  <Camera className="h-3 w-3" />
                </Button>
              </div>
              <div>
                <h2 className="text-2xl font-bold font-devanagari">{profile.name}</h2>
                <p className="text-muted-foreground flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span className="font-devanagari">{profile.location}</span>
                </p>
                <Badge variant="secondary" className="mt-1 font-devanagari">
                  {profile.occupation}
                </Badge>
              </div>
            </div>
            <Button
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className={isEditing ? "nava-button-primary" : ""}
              variant={isEditing ? "default" : "outline"}
            >
              <Edit className="h-4 w-4 mr-2" />
              <span className={language === 'hi' ? 'font-devanagari' : ''}>
                {isEditing ? t('common.save') : t('common.edit')}
              </span>
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="font-devanagari">नाम</Label>
              <Input
                value={profile.name}
                onChange={(e) => setProfile({...profile, name: e.target.value})}
                disabled={!isEditing}
                className="font-devanagari"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="font-devanagari">व्यवसाय</Label>
              <Input
                value={profile.occupation}
                onChange={(e) => setProfile({...profile, occupation: e.target.value})}
                disabled={!isEditing}
                className="font-devanagari"
              />
            </div>
            
            <div className="space-y-2">
              <Label>ईमेल</Label>
              <Input
                value={profile.email}
                onChange={(e) => setProfile({...profile, email: e.target.value})}
                disabled={!isEditing}
                type="email"
              />
            </div>
            
            <div className="space-y-2">
              <Label>फोन नंबर</Label>
              <Input
                value={profile.phone}
                onChange={(e) => setProfile({...profile, phone: e.target.value})}
                disabled={!isEditing}
                type="tel"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="font-devanagari">स्थान</Label>
              <Input
                value={profile.location}
                onChange={(e) => setProfile({...profile, location: e.target.value})}
                disabled={!isEditing}
                className="font-devanagari"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="font-devanagari">भाषा</Label>
              <Input
                value={profile.language}
                onChange={(e) => setProfile({...profile, language: e.target.value})}
                disabled={!isEditing}
                className="font-devanagari"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Queries */}
      <Card className="nava-card mb-6">
        <CardHeader>
          <CardTitle className="flex items-center font-devanagari">
            <History className="h-5 w-5 mr-2" />
            हाल के सवाल
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentQueries.map((query, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium font-devanagari">{query.question}</p>
                  <p className="text-sm text-muted-foreground font-devanagari">
                    {query.date} • {query.time}
                  </p>
                </div>
                <Button variant="ghost" size="sm">
                  <Bookmark className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4 font-devanagari">
            सभी देखें
          </Button>
        </CardContent>
      </Card>

      {/* Saved Schemes */}
      <Card className="nava-card mb-6">
        <CardHeader>
          <CardTitle className="flex items-center font-devanagari">
            <Bookmark className="h-5 w-5 mr-2" />
            सेव की गई योजनाएं
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {savedSchemes.map((scheme, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                <div>
                  <p className="font-medium font-devanagari">{scheme.name}</p>
                  <Badge variant="outline" className="font-devanagari text-xs mt-1">
                    {scheme.category}
                  </Badge>
                </div>
                <Button variant="outline" size="sm" className="font-devanagari">
                  देखें
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Settings & Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Settings */}
        <Card className="nava-card">
          <CardHeader>
            <CardTitle className="flex items-center font-devanagari">
              <Settings className="h-5 w-5 mr-2" />
              सेटिंग्स
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              variant="outline" 
              className={`w-full justify-start ${language === 'hi' ? 'font-devanagari' : ''}`}
              onClick={() => openSettings('notifications')}
            >
              <Bell className="h-4 w-4 mr-2" />
              {t('settings.notifications')}
            </Button>
            <Button 
              variant="outline" 
              className={`w-full justify-start ${language === 'hi' ? 'font-devanagari' : ''}`}
              onClick={() => openSettings('language')}
            >
              <Languages className="h-4 w-4 mr-2" />
              {t('settings.language')}
            </Button>
            <Button 
              variant="outline" 
              className={`w-full justify-start ${language === 'hi' ? 'font-devanagari' : ''}`}
              onClick={() => openSettings('privacy')}
            >
              <Shield className="h-4 w-4 mr-2" />
              {t('settings.privacy')}
            </Button>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card className="nava-card">
          <CardHeader>
            <CardTitle className="flex items-center font-devanagari">
              <User className="h-5 w-5 mr-2" />
              खाता
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              variant="outline" 
              className={`w-full justify-start ${language === 'hi' ? 'font-devanagari' : ''}`}
              onClick={() => openSettings('help')}
            >
              <Mail className="h-4 w-4 mr-2" />
              {t('settings.contact')}
            </Button>
            <Button 
              variant="outline" 
              className={`w-full justify-start ${language === 'hi' ? 'font-devanagari' : ''}`}
              onClick={() => openSettings('help')}
            >
              <Shield className="h-4 w-4 mr-2" />
              {t('settings.help')}
            </Button>
            <Button 
              variant="destructive" 
              className={`w-full justify-start ${language === 'hi' ? 'font-devanagari' : ''}`}
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              {t('profile.logout')}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* App Info */}
      <Card className="nava-card mt-6">
        <CardContent className="p-4 text-center">
          <div className="space-y-2">
            <h3 className="font-bold nava-gradient-text font-devanagari">NAVA - भारत की आवाज़</h3>
            <p className="text-sm text-muted-foreground font-devanagari">
              संस्करण 1.0.0 • Made with ❤️ for Bharat
            </p>
            <p className="text-xs text-muted-foreground font-devanagari">
              © 2024 भारत सरकार | सभी अधिकार सुरक्षित
            </p>
          </div>
        </CardContent>
      </Card>

      <SettingsDialog 
        open={settingsOpen} 
        onOpenChange={setSettingsOpen}
        activeTab={settingsTab}
      />
    </div>
  );
};