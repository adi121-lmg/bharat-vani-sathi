import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, MessageCircle, Briefcase, FileText, Building, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { 
    icon: Home, 
    label: "होम", 
    path: "/", 
    englishLabel: "Home" 
  },
  { 
    icon: MessageCircle, 
    label: "पूछें", 
    path: "/ask", 
    englishLabel: "Ask" 
  },
  { 
    icon: Briefcase, 
    label: "नौकरी", 
    path: "/jobs", 
    englishLabel: "Jobs" 
  },
  { 
    icon: FileText, 
    label: "योजना", 
    path: "/schemes", 
    englishLabel: "Schemes" 
  },
  { 
    icon: Building, 
    label: "सरकार", 
    path: "/govt", 
    englishLabel: "Govt" 
  },
  { 
    icon: User, 
    label: "प्रोफाइल", 
    path: "/profile", 
    englishLabel: "Profile" 
  }
];

export const BottomNavigation: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border z-40">
      <div className="container mx-auto px-2">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            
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
                <span className="text-xs font-medium font-devanagari leading-none">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};