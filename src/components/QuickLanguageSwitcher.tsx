import React from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Languages, Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useToast } from "@/hooks/use-toast";

export const QuickLanguageSwitcher: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { toast } = useToast();

  const handleLanguageChange = (newLang: 'hi' | 'en') => {
    setLanguage(newLang);
    toast({
      title: t('toast.languageChanged'),
      description: t('toast.languageChangedDesc').replace('{}', newLang === 'hi' ? 'हिंदी' : 'English'),
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="flex items-center space-x-1">
          <Languages className="h-4 w-4" />
          <span className="text-xs font-bold">{language.toUpperCase()}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuItem 
          onClick={() => handleLanguageChange('hi')}
          className="flex items-center justify-between"
        >
          <div className="flex items-center space-x-2">
            <span>🇮🇳</span>
            <span className="font-devanagari">हिंदी</span>
          </div>
          {language === 'hi' && <Check className="h-4 w-4" />}
        </DropdownMenuItem>
        <DropdownMenuItem 
          onClick={() => handleLanguageChange('en')}
          className="flex items-center justify-between"
        >
          <div className="flex items-center space-x-2">
            <span>🇬🇧</span>
            <span>English</span>
          </div>
          {language === 'en' && <Check className="h-4 w-4" />}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};