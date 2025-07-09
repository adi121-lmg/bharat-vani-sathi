import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Mic, 
  Send, 
  Volume2, 
  Bookmark,
  User,
  Bot,
  MicOff,
  Loader2
} from "lucide-react";
import { VoiceAvatar } from "@/components/VoiceAvatar";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export const AskNava: React.FC = () => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'नमस्ते! मैं NAVA हूं, भारत की आवाज़। मैं आपकी सरकारी योजनाओं, नौकरियों और सेवाओं में मदद कर सकती हूं। आप क्या जानना चाहते हैं?',
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(text),
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const getAIResponse = (question: string): string => {
    const lowerQ = question.toLowerCase();
    
    if (lowerQ.includes('योजना') || lowerQ.includes('scheme')) {
      return 'आपके लिए कुछ मुख्य सरकारी योजनाएं हैं:\n\n🌾 PM-KISAN: किसानों के लिए ₹6000 सालाना\n🏥 आयुष्मान भारत: मुफ्त इलाज ₹5 लाख तक\n🏠 PM आवास योजना: सब्सिडी पर घर\n👩 महिला सम्मान योजना: महिलाओं के लिए विशेष\n\nकौन सी योजना के बारे में और जानना चाहते हैं?';
    }
    
    if (lowerQ.includes('नौकरी') || lowerQ.includes('job')) {
      return 'सरकारी नौकरियों की जानकारी:\n\n🚂 रेलवे भर्ती: 10,000+ पद\n👮 पुलिस भर्ती: विभिन्न राज्यों में\n🏫 शिक्षक भर्ती: SSC और राज्य स्तर पर\n🏛️ बैंक भर्ती: IBPS और SBI\n\nआपकी योग्यता और स्थान बताइए, मैं बेहतर सुझाव दे सकूंगी।';
    }
    
    if (lowerQ.includes('आधार') || lowerQ.includes('aadhaar')) {
      return 'आधार सेवाएं:\n\n📱 मोबाइल नंबर अपडेट करें\n📧 ईमेल अपडेट करें\n📄 डुप्लिकेट आधार कार्ड\n🔒 आधार लॉक/अनलॉक\n\nनजदीकी आधार केंद्र: आधार की वेबसाइट पर जाकर पता लगाएं।';
    }
    
    return 'मुझे खुशी होगी आपकी मदद करने में! क्या आप इसके बारे में और विस्तार से बता सकते हैं? मैं सरकारी योजनाओं, नौकरियों, और डिजिटल सेवाओं के बारे में जानकारी दे सकती हूं। 😊';
  };

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    if (!isListening) {
      toast({
        title: "🎙️ आवाज़ रिकॉर्डिंग शुरू",
        description: "अपना सवाल बोलिए...",
      });
    } else {
      toast({
        title: "⏹️ रिकॉर्डिंग बंद",
        description: "आवाज़ सुनना बंद किया गया",
      });
    }
  };

  const handlePlayResponse = (text: string) => {
    setIsPlaying(true);
    toast({
      title: "🔊 जवाब सुना रहे हैं",
      description: "आवाज़ में जवाब चल रहा है...",
    });
    
    // Simulate TTS playing
    setTimeout(() => {
      setIsPlaying(false);
    }, 3000);
  };

  const quickQuestions = [
    "PM-KISAN योजना क्या है?",
    "सरकारी नौकरी कैसे पाएं?",
    "आधार कार्ड कैसे बनाएं?",
    "राशन कार्ड के लिए आवेदन"
  ];

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-6">
        <VoiceAvatar isListening={isListening} size="md" />
        <h1 className="text-2xl font-bold mt-4 mb-2 font-devanagari nava-gradient-text">
          NAVA से पूछें 🗣️
        </h1>
        <p className="text-muted-foreground font-devanagari">
          आवाज़ या टेक्स्ट में अपना सवाल पूछें
        </p>
      </div>

      {/* Quick Questions */}
      <div className="mb-6">
        <h3 className="text-sm font-medium mb-3 font-devanagari">तुरंत पूछें:</h3>
        <div className="flex flex-wrap gap-2">
          {quickQuestions.map((question, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => handleSendMessage(question)}
              className="text-xs font-devanagari hover:bg-primary/5"
            >
              {question}
            </Button>
          ))}
        </div>
      </div>

      {/* Chat Messages */}
      <Card className="nava-card mb-6">
        <CardContent className="p-4">
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start space-x-3 ${
                  message.isUser ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  message.isUser 
                    ? 'bg-secondary text-secondary-foreground' 
                    : 'bg-primary text-primary-foreground'
                }`}>
                  {message.isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                
                <div className={`flex-1 ${message.isUser ? 'text-right' : ''}`}>
                  <div className={`inline-block p-3 rounded-lg max-w-[80%] ${
                    message.isUser
                      ? 'bg-secondary text-secondary-foreground'
                      : 'bg-muted'
                  }`}>
                    <p className="whitespace-pre-line font-devanagari">{message.text}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {message.timestamp.toLocaleTimeString('hi-IN')}
                    </p>
                  </div>
                  
                  {!message.isUser && (
                    <div className="flex items-center space-x-2 mt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handlePlayResponse(message.text)}
                        disabled={isPlaying}
                      >
                        <Volume2 className="h-4 w-4 mr-1" />
                        सुनें
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Bookmark className="h-4 w-4 mr-1" />
                        सेव करें
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Bot className="h-4 w-4 text-primary-foreground" />
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="font-devanagari">सोच रहे हैं...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </CardContent>
      </Card>

      {/* Input Area */}
      <Card className="nava-card">
        <CardContent className="p-4">
          <div className="flex items-center space-x-2">
            <div className="flex-1">
              <Input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="अपना सवाल यहां लिखें..."
                className="font-devanagari"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(inputText);
                  }
                }}
              />
            </div>
            
            <Button
              variant="outline"
              size="icon"
              onClick={handleVoiceToggle}
              className={isListening ? 'bg-destructive text-destructive-foreground' : ''}
            >
              {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </Button>
            
            <Button
              onClick={() => handleSendMessage(inputText)}
              disabled={!inputText.trim() || isLoading}
              className="nava-button-primary"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};