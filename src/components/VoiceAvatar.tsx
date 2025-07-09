import React from "react";
import { cn } from "@/lib/utils";

interface VoiceAvatarProps {
  isListening?: boolean;
  size?: "sm" | "md" | "lg";
}

export const VoiceAvatar: React.FC<VoiceAvatarProps> = ({ 
  isListening = false, 
  size = "lg" 
}) => {
  const sizeClasses = {
    sm: "w-16 h-16",
    md: "w-24 h-24", 
    lg: "w-32 h-32"
  };

  return (
    <div className="flex items-center justify-center">
      <div className={cn(
        sizeClasses[size],
        "relative mx-auto"
      )}>
        {/* Outer Glow Rings */}
        <div className={cn(
          "absolute inset-0 rounded-full border-4 border-primary/30",
          isListening && "animate-ping"
        )} />
        <div className={cn(
          "absolute inset-2 rounded-full border-2 border-primary/50",
          isListening && "animate-pulse"
        )} />
        
        {/* Main Avatar */}
        <div className={cn(
          "absolute inset-4 rounded-full flex items-center justify-center text-white font-bold text-2xl nava-avatar-pulse",
          isListening 
            ? "bg-gradient-to-br from-primary via-primary-glow to-secondary animate-glow" 
            : "bg-gradient-to-br from-primary to-primary-glow"
        )}>
          {/* Indian Flag Tricolor Accent */}
          <div className="relative">
            <span className="font-devanagari font-bold">
              {isListening ? "🎙️" : "न"}
            </span>
            {/* Subtle tricolor indicator */}
            <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gradient-to-b from-primary via-white to-secondary opacity-80" />
          </div>
        </div>

        {/* Voice Wave Animation */}
        {isListening && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex space-x-1">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-primary rounded-full animate-bounce-soft"
                  style={{
                    height: Math.random() * 20 + 10,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: "0.8s"
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};