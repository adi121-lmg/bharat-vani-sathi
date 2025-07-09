import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter,
  Users,
  CreditCard,
  Home,
  GraduationCap,
  Heart,
  Sprout,
  ExternalLink,
  Info
} from "lucide-react";

interface Scheme {
  id: string;
  name: string;
  category: "किसान" | "महिला" | "छात्र" | "गरीब" | "बुजुर्ग" | "व्यापारी";
  description: string;
  eligibility: string[];
  benefit: string;
  documents: string[];
  applyLink: string;
  icon: any;
  color: string;
}

export const Schemes: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('सभी');

  const schemes: Scheme[] = [
    {
      id: '1',
      name: 'PM-KISAN सम्मान निधि',
      category: 'किसान',
      description: 'छोटे और सीमांत किसानों को आर्थिक सहायता प्रदान करने के लिए यह योजना शुरू की गई है।',
      eligibility: ['2 हेक्टेयर तक की खेती', 'किसान परिवार', 'आधार कार्ड अनिवार्य'],
      benefit: '₹6,000 प्रति वर्ष (₹2,000 की 3 किस्तें)',
      documents: ['आधार कार्ड', 'बैंक पासबुक', 'जमीन के कागजात', 'किसान रजिस्ट्रेशन'],
      applyLink: 'https://pmkisan.gov.in',
      icon: Sprout,
      color: 'from-green-500 to-green-600'
    },
    {
      id: '2',
      name: 'आयुष्मान भारत योजना',
      category: 'गरीब',
      description: 'गरीब परिवारों को मुफ्त इलाज की सुविधा प्रदान करने वाली दुनिया की सबसे बड़ी स्वास्थ्य योजना।',
      eligibility: ['BPL परिवार', 'SECC 2011 में नाम', 'ऑटो रिक्शा चालक', 'घरेलू कामगार'],
      benefit: '₹5 लाख तक का मुफ्त इलाज प्रति परिवार प्रति वर्ष',
      documents: ['आधार कार्ड', 'राशन कार्ड', 'पहचान प्रमाण', 'आय प्रमाण पत्र'],
      applyLink: 'https://pmjay.gov.in',
      icon: Heart,
      color: 'from-red-500 to-pink-600'
    },
    {
      id: '3',
      name: 'PM आवास योजना',
      category: 'गरीब',
      description: 'सभी को पक्का मकान उपलब्ध कराने के लिए शुरू की गई योजना। गरीब परिवारों को घर बनाने के लिए सब्सिडी।',
      eligibility: ['कच्चा घर या बेघर', 'आर्थिकरूप से कमजोर वर्ग', 'परिवार में कोई पक्का घर नहीं'],
      benefit: '₹1.20 लाख (ग्रामीण) / ₹2.50 लाख (शहरी) सब्सिडी',
      documents: ['आधार कार्ड', 'आय प्रमाण पत्र', 'जाति प्रमाण पत्र', 'बैंक पासबुक'],
      applyLink: 'https://pmaymis.gov.in',
      icon: Home,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: '4',
      name: 'बेटी बचाओ बेटी पढ़ाओ',
      category: 'महिला',
      description: 'बालिकाओं की शिक्षा और सुरक्षा के लिए शुरू की गई योजना। लड़कियों के लिए विशेष छात्रवृत्ति।',
      eligibility: ['बालिका', 'शिक्षा में नामांकन', 'सभी वर्गों के लिए'],
      benefit: 'छात्रवृत्ति + शिक्षा सहायता + जागरूकता कार्यक्रम',
      documents: ['जन्म प्रमाण पत्र', 'स्कूल प्रमाण पत्र', 'आधार कार्ड', 'बैंक पासबुक'],
      applyLink: 'https://wcd.nic.in',
      icon: GraduationCap,
      color: 'from-purple-500 to-pink-600'
    },
    {
      id: '5',
      name: 'जन धन योजना',
      category: 'व्यापारी',
      description: 'सभी को बैंकिंग सेवाएं उपलब्ध कराने के लिए शुरू की गई योजना। जीरो बैलेंस पर खाता खोलें।',
      eligibility: ['कोई भी भारतीय नागरिक', 'आधार कार्ड होना जरूरी', '18 वर्ष से अधिक उम्र'],
      benefit: 'मुफ्त बैंक खाता + RuPay कार्ड + ₹2 लाख दुर्घटना बीमा',
      documents: ['आधार कार्ड', 'पैन कार्ड (वैकल्पिक)', 'फोटो', 'पहचान प्रमाण'],
      applyLink: 'https://pmjdy.gov.in',
      icon: CreditCard,
      color: 'from-orange-500 to-red-600'
    },
    {
      id: '6',
      name: 'प्रधानमंत्री छात्रवृत्ति योजना',
      category: 'छात्र',
      description: 'मेधावी छात्रों को उच्च शिक्षा के लिए छात्रवृत्ति प्रदान करने वाली योजना।',
      eligibility: ['12वीं में 80% या अधिक अंक', 'पारिवारिक आय ₹8 लाख से कम', 'भारतीय नागरिक'],
      benefit: '₹36,000 प्रति वर्ष (लड़के) / ₹43,000 प्रति वर्ष (लड़कियां)',
      documents: ['12वीं की मार्कशीट', 'आय प्रमाण पत्र', 'आधार कार्ड', 'बैंक पासबुक'],
      applyLink: 'https://scholarships.gov.in',
      icon: GraduationCap,
      color: 'from-indigo-500 to-purple-600'
    }
  ];

  const categories = ['सभी', 'किसान', 'महिला', 'छात्र', 'गरीब', 'बुजुर्ग', 'व्यापारी'];

  const filteredSchemes = schemes.filter(scheme => {
    const matchesSearch = scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'सभी' || scheme.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold nava-gradient-text font-devanagari mb-2">
          सरकारी योजनाएं 📋
        </h1>
        <p className="text-muted-foreground font-devanagari">
          आपके लिए सरकार की कल्याणकारी योजनाओं की जानकारी
        </p>
      </div>

      {/* Search and Filter */}
      <Card className="nava-card mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="योजना खोजें..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 font-devanagari"
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="font-devanagari"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSchemes.map((scheme) => {
          const Icon = scheme.icon;
          return (
            <Card key={scheme.id} className="nava-card hover:shadow-lg transition-all duration-200 hover:scale-105">
              <CardHeader className="pb-3">
                <div className="flex items-start space-x-3">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${scheme.color} flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg font-devanagari text-primary">
                      {scheme.name}
                    </CardTitle>
                    <Badge variant="secondary" className="font-devanagari mt-1">
                      {scheme.category}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0 space-y-4">
                <p className="text-sm text-muted-foreground font-devanagari">
                  {scheme.description}
                </p>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium text-sm mb-2 font-devanagari">💰 लाभ:</h4>
                    <p className="text-sm bg-primary/5 p-2 rounded font-devanagari">
                      {scheme.benefit}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-sm mb-2 font-devanagari">✅ योग्यता:</h4>
                    <ul className="text-xs space-y-1">
                      {scheme.eligibility.map((item, index) => (
                        <li key={index} className="flex items-center text-muted-foreground font-devanagari">
                          <span className="w-1 h-1 bg-primary rounded-full mr-2"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-sm mb-2 font-devanagari">📄 दस्तावेज़:</h4>
                    <div className="flex flex-wrap gap-1">
                      {scheme.documents.slice(0, 2).map((doc, index) => (
                        <Badge key={index} variant="outline" className="text-xs font-devanagari">
                          {doc}
                        </Badge>
                      ))}
                      {scheme.documents.length > 2 && (
                        <Badge variant="outline" className="text-xs font-devanagari">
                          +{scheme.documents.length - 2} और
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 pt-2">
                  <Button className="nava-button-primary flex-1 sm:flex-none">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    आवेदन करें
                  </Button>
                  <Button variant="outline" size="sm" className="font-devanagari">
                    <Info className="h-4 w-4 mr-1" />
                    विस्तार
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredSchemes.length === 0 && (
        <Card className="nava-card">
          <CardContent className="p-8 text-center">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2 font-devanagari">कोई योजना नहीं मिली</h3>
            <p className="text-muted-foreground font-devanagari">
              अपने खोज शब्द बदलकर फिर कोशिश करें
            </p>
          </CardContent>
        </Card>
      )}

      {/* Help Section */}
      <Card className="nava-card mt-6">
        <CardContent className="p-4">
          <div className="text-center">
            <h3 className="font-semibold mb-2 font-devanagari">योजना चुनने में मदद चाहिए?</h3>
            <p className="text-sm text-muted-foreground mb-4 font-devanagari">
              NAVA से पूछें - "मेरे लिए कौन सी योजना सही है?" या "किसान योजनाओं के बारे में बताएं"
            </p>
            <Button variant="outline" className="font-devanagari">
              NAVA से पूछें
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};