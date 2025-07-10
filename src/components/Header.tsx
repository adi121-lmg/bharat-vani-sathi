import React, { useState } from "react";
import { Bell, User, Settings, Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { SettingsDialog } from "./SettingsDialog";
import { useLocation } from "react-router-dom";

export const Header: React.FC = () => {
  const { language, t } = useLanguage();
  const { user: authUser, signOut } = useAuth();
  const location = useLocation();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<'notifications' | 'language' | 'privacy' | 'help'>('notifications');

  const openSettings = (tab: 'notifications' | 'language' | 'privacy' | 'help' = 'notifications') => {
    setSettingsTab(tab);
    setSettingsOpen(true);
  };

  const getGreeting = () => {
    const name = authUser?.user_metadata?.full_name || authUser?.email || 'User';
    if (language === 'hi') {
      return `👋 नमस्ते ${name}!`;
    } else {
      return `👋 Hello ${name}!`;
    }
  };

  return (
    <>
      <header className="bg-background/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo and Greeting */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">न</span>
              </div>
              <div>
                <h1 className={`text-lg font-bold nava-gradient-text ${language === 'hi' ? 'font-devanagari' : ''}`}>
                  NAVA
                </h1>
                <p className={`text-xs text-muted-foreground ${language === 'hi' ? 'font-devanagari' : ''}`}>
                  {getGreeting()}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-2">
              {/* Language Toggle */}
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => openSettings('language')}
                className="relative"
              >
                <Languages className="h-5 w-5" />
                <Badge 
                  variant="secondary" 
                  className="absolute -top-1 -right-1 text-xs px-1 py-0 h-4 min-w-4"
                >
                  {language.toUpperCase()}
                </Badge>
              </Button>

              {/* Notifications */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative"
                onClick={() => openSettings('notifications')}
              >
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full animate-pulse"></span>
              </Button>

              {/* Settings */}
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => openSettings('notifications')}
              >
                <Settings className="h-5 w-5" />
              </Button>

              {/* Profile */}
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <SettingsDialog 
        open={settingsOpen} 
        onOpenChange={setSettingsOpen}
        activeTab={settingsTab}
      />
    </>
  );
};