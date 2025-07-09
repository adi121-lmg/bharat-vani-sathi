import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, MessageCircle, Briefcase, FileText, Building, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

const navItems = [
  { 
    icon: Home, 
    labelHi: "होम", 
    labelEn: "Home",
    path: "/" 
  },
  { 
    icon: MessageCircle, 
    labelHi: "पूछें", 
    labelEn: "Ask",
    path: "/ask"
  },
  { 
    icon: Briefcase, 
    labelHi: "नौकरी", 
    labelEn: "Jobs",
    path: "/jobs"
  },
  { 
    icon: FileText, 
    labelHi: "योजना", 
    labelEn: "Schemes",
    path: "/schemes"
  },
  { 
    icon: Building, 
    labelHi: "सरकार", 
    labelEn: "Govt",
    path: "/govt"
  },
  { 
    icon: User, 
    labelHi: "प्रोफाइल", 
    labelEn: "Profile",
    path: "/profile"
  }
];

export const BottomNavigation: React.FC = () => {
  const location = useLocation();
  const { language } = useLanguage();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border z-40">
      <div className="container mx-auto px-2">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            const label = language === 'hi' ? item.labelHi : item.labelEn;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center justify-center min-w-0 px-1 py-2 rounded-xl transition-all duration-200",
                  isActive 
                    ? "bg-primary/10 text-primary scale-105" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                <Icon className={cn("h-5 w-5 mb-1", isActive && "animate-bounce-soft")} />
                <span className={cn(
                  "text-xs font-medium leading-none",
                  language === 'hi' ? 'font-devanagari' : ''
                )}>
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};