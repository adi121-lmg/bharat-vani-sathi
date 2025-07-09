import React from "react";
import { Bell, User, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Header: React.FC = () => {
  const user = { name: "Aditya", language: "Hindi" }; // Mock user data

  return (
    <header className="bg-background/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and Greeting */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">न</span>
            </div>
            <div>
              <h1 className="text-lg font-bold nava-gradient-text font-devanagari">NAVA</h1>
              <p className="text-xs text-muted-foreground font-devanagari">
                👋 नमस्ते {user.name}!
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full"></span>
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};