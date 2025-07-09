import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import {
  Bell,
  Languages,
  Shield,
  Volume2,
  Mail,
  HelpCircle,
  Check
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeTab?: 'notifications' | 'language' | 'privacy' | 'help';
}

export const SettingsDialog: React.FC<SettingsDialogProps> = ({
  open,
  onOpenChange,
  activeTab = 'notifications'
}) => {
  const { language, setLanguage, t } = useLanguage();
  const { toast } = useToast();
  const [currentTab, setCurrentTab] = useState(activeTab);
  
  const [notificationSettings, setNotificationSettings] = useState({
    schemes: true,
    jobs: true,
    holidays: false,
    announcements: true,
    sound: true,
    vibration: true
  });

  const [privacySettings, setPrivacySettings] = useState({
    shareLocation: false,
    shareUsage: true,
    personalizedContent: true,
    saveHistory: true
  });

  const handleLanguageChange = (newLang: 'hi' | 'en') => {
    setLanguage(newLang);
    toast({
      title: t('toast.languageChanged'),
      description: t('toast.languageChangedDesc').replace('{}', newLang === 'hi' ? 'हिंदी' : 'English'),
    });
  };

  const tabs = [
    { id: 'notifications', icon: Bell, label: t('settings.notifications') },
    { id: 'language', icon: Languages, label: t('settings.language') },
    { id: 'privacy', icon: Shield, label: t('settings.privacy') },
    { id: 'help', icon: HelpCircle, label: t('settings.help') }
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className={language === 'hi' ? 'font-devanagari' : ''}>
            {t('profile.settings')}
          </DialogTitle>
          <DialogDescription className={language === 'hi' ? 'font-devanagari' : ''}>
            अपनी पसंद के अनुसार NAVA को कस्टमाइज़ करें
          </DialogDescription>
        </DialogHeader>

        {/* Tab Navigation */}
        <div className="flex border-b">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id as any)}
                className={`flex-1 flex flex-col items-center p-3 text-xs transition-colors ${
                  currentTab === tab.id
                    ? 'text-primary border-b-2 border-primary bg-primary/5'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="h-4 w-4 mb-1" />
                <span className={language === 'hi' ? 'font-devanagari' : ''}>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-1">
          {currentTab === 'notifications' && (
            <div className="space-y-4">
              <div className="space-y-3">
                <h4 className={`font-medium ${language === 'hi' ? 'font-devanagari' : ''}`}>
                  पुश नोटिफिकेशन
                </h4>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className={language === 'hi' ? 'font-devanagari' : ''}>नई योजनाएं</Label>
                      <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                        नई सरकारी योजनाओं की सूचना
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.schemes}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, schemes: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className={language === 'hi' ? 'font-devanagari' : ''}>नौकरी अलर्ट</Label>
                      <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                        नई सरकारी नौकरियों की जानकारी
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.jobs}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, jobs: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className={language === 'hi' ? 'font-devanagari' : ''}>त्योहार अलर्ट</Label>
                      <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                        छुट्टियों और त्योहारों की याद
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.holidays}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, holidays: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className={language === 'hi' ? 'font-devanagari' : ''}>सरकारी घोषणाएं</Label>
                      <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                        महत्वपूर्ण सरकारी अपडेट
                      </p>
                    </div>
                    <Switch
                      checked={notificationSettings.announcements}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, announcements: checked })
                      }
                    />
                  </div>
                </div>

                <Separator />

                <h4 className={`font-medium ${language === 'hi' ? 'font-devanagari' : ''}`}>
                  साउंड और वाइब्रेशन
                </h4>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Volume2 className="h-4 w-4" />
                      <Label className={language === 'hi' ? 'font-devanagari' : ''}>साउंड</Label>
                    </div>
                    <Switch
                      checked={notificationSettings.sound}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, sound: checked })
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="h-4 w-4 rounded-full bg-primary"></div>
                      <Label className={language === 'hi' ? 'font-devanagari' : ''}>वाइब्रेशन</Label>
                    </div>
                    <Switch
                      checked={notificationSettings.vibration}
                      onCheckedChange={(checked) =>
                        setNotificationSettings({ ...notificationSettings, vibration: checked })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentTab === 'language' && (
            <div className="space-y-4">
              <h4 className={`font-medium ${language === 'hi' ? 'font-devanagari' : ''}`}>
                भाषा चुनें / Select Language
              </h4>
              
              <div className="space-y-2">
                <Button
                  variant={language === 'hi' ? 'default' : 'outline'}
                  className="w-full justify-between"
                  onClick={() => handleLanguageChange('hi')}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">🇮🇳</span>
                    <span className="font-devanagari">हिंदी</span>
                  </div>
                  {language === 'hi' && <Check className="h-4 w-4" />}
                </Button>

                <Button
                  variant={language === 'en' ? 'default' : 'outline'}
                  className="w-full justify-between"
                  onClick={() => handleLanguageChange('en')}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">🇬🇧</span>
                    <span>English</span>
                  </div>
                  {language === 'en' && <Check className="h-4 w-4" />}
                </Button>
              </div>

              <div className="bg-muted/30 p-3 rounded-lg">
                <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                  💡 {language === 'hi' 
                    ? 'भाषा बदलने के बाद ऐप अपने आप अपडेट हो जाएगा।' 
                    : 'The app will automatically update after changing the language.'}
                </p>
              </div>
            </div>
          )}

          {currentTab === 'privacy' && (
            <div className="space-y-4">
              <h4 className={`font-medium ${language === 'hi' ? 'font-devanagari' : ''}`}>
                प्राइवेसी कंट्रोल
              </h4>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className={language === 'hi' ? 'font-devanagari' : ''}>स्थान साझा करें</Label>
                    <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                      स्थानीय सेवाओं के लिए
                    </p>
                  </div>
                  <Switch
                    checked={privacySettings.shareLocation}
                    onCheckedChange={(checked) =>
                      setPrivacySettings({ ...privacySettings, shareLocation: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className={language === 'hi' ? 'font-devanagari' : ''}>उपयोग डेटा साझा करें</Label>
                    <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                      बेहतर सेवा के लिए
                    </p>
                  </div>
                  <Switch
                    checked={privacySettings.shareUsage}
                    onCheckedChange={(checked) =>
                      setPrivacySettings({ ...privacySettings, shareUsage: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className={language === 'hi' ? 'font-devanagari' : ''}>व्यक्तिगत सुझाव</Label>
                    <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                      आपकी रुचि के अनुसार
                    </p>
                  </div>
                  <Switch
                    checked={privacySettings.personalizedContent}
                    onCheckedChange={(checked) =>
                      setPrivacySettings({ ...privacySettings, personalizedContent: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className={language === 'hi' ? 'font-devanagari' : ''}>इतिहास सेव करें</Label>
                    <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                      सवाल-जवाब का रिकॉर्ड
                    </p>
                  </div>
                  <Switch
                    checked={privacySettings.saveHistory}
                    onCheckedChange={(checked) =>
                      setPrivacySettings({ ...privacySettings, saveHistory: checked })
                    }
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Shield className="h-4 w-4 mr-2" />
                  <span className={language === 'hi' ? 'font-devanagari' : ''}>
                    डेटा डाउनलोड करें
                  </span>
                </Button>
                <Button variant="outline" className="w-full justify-start text-destructive">
                  <Shield className="h-4 w-4 mr-2" />
                  <span className={language === 'hi' ? 'font-devanagari' : ''}>
                    खाता डिलीट करें
                  </span>
                </Button>
              </div>
            </div>
          )}

          {currentTab === 'help' && (
            <div className="space-y-4">
              <h4 className={`font-medium ${language === 'hi' ? 'font-devanagari' : ''}`}>
                सहायता और सपोर्ट
              </h4>

              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <HelpCircle className="h-4 w-4 mr-2" />
                  <span className={language === 'hi' ? 'font-devanagari' : ''}>
                    कैसे उपयोग करें?
                  </span>
                </Button>

                <Button variant="outline" className="w-full justify-start">
                  <Mail className="h-4 w-4 mr-2" />
                  <span className={language === 'hi' ? 'font-devanagari' : ''}>
                    हमसे संपर्क करें
                  </span>
                </Button>

                <Button variant="outline" className="w-full justify-start">
                  <Shield className="h-4 w-4 mr-2" />
                  <span className={language === 'hi' ? 'font-devanagari' : ''}>
                    प्राइवेसी पालिसी
                  </span>
                </Button>

                <Button variant="outline" className="w-full justify-start">
                  <HelpCircle className="h-4 w-4 mr-2" />
                  <span className={language === 'hi' ? 'font-devanagari' : ''}>
                    सर्विस की शर्तें
                  </span>
                </Button>
              </div>

              <Separator />

              <div className="text-center space-y-2">
                <h5 className={`font-medium ${language === 'hi' ? 'font-devanagari' : ''}`}>
                  ऐप की जानकारी
                </h5>
                <div className="space-y-1">
                  <Badge variant="outline" className={language === 'hi' ? 'font-devanagari' : ''}>
                    संस्करण 1.0.0
                  </Badge>
                  <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                    Made with ❤️ for Bharat
                  </p>
                  <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                    © 2024 भारत सरकार
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            {t('common.close')}
          </Button>
          <Button onClick={() => onOpenChange(false)} className="nava-button-primary">
            {t('common.save')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};