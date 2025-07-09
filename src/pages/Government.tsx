import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  MapPin, 
  Clock, 
  Phone, 
  Calendar,
  Building,
  Users,
  Navigation,
  ExternalLink
} from "lucide-react";

interface Office {
  id: string;
  name: string;
  type: "CSC" | "तहसील" | "RTO" | "पंचायत" | "बैंक" | "पोस्ट ऑफिस";
  address: string;
  district: string;
  state: string;
  timings: string;
  phone: string;
  services: string[];
  distance?: string;
}

export const Government: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('सभी');

  const offices: Office[] = [
    {
      id: '1',
      name: 'जन सेवा केंद्र (CSC)',
      type: 'CSC',
      address: 'मुख्य बाजार, सेक्टर 15',
      district: 'गुरुग्राम',
      state: 'हरियाणा',
      timings: 'सुबह 9:00 - शाम 6:00',
      phone: '9876543210',
      services: ['आधार सेवा', 'पैन कार्ड', 'डिजिटल पेमेंट', 'बिजली बिल', 'गैस कनेक्शन'],
      distance: '2.1 km'
    },
    {
      id: '2',
      name: 'तहसील कार्यालय',
      type: 'तहसील',
      address: 'सिविल लाइन्स, गुरुग्राम',
      district: 'गुरुग्राम',
      state: 'हरियाणा',
      timings: 'सुबह 10:00 - शाम 5:00 (सोमवार-शुक्रवार)',
      phone: '0124-2234567',
      services: ['जमीन रिकॉर्ड', 'आय प्रमाण पत्र', 'जाति प्रमाण पत्र', 'निवास प्रमाण पत्र'],
      distance: '3.5 km'
    },
    {
      id: '3',
      name: 'RTO कार्यालय गुरुग्राम',
      type: 'RTO',
      address: 'सेक्टर 19, गुरुग्राम',
      district: 'गुरुग्राम',
      state: 'हरियाणा',
      timings: 'सुबह 9:30 - शाम 5:30 (सोमवार-शुक्रवार)',
      phone: '0124-2334455',
      services: ['ड्राइविंग लाइसेंस', 'वाहन रजिस्ट्रेशन', 'RC रिन्यूअल', 'परमिट'],
      distance: '5.2 km'
    }
  ];

  const officeTypes = ['सभी', 'CSC', 'तहसील', 'RTO', 'पंचायत', 'बैंक', 'पोस्ट ऑफिस'];

  const filteredOffices = offices.filter(office => {
    const matchesSearch = office.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         office.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         office.services.some(service => service.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesType = selectedType === 'सभी' || office.type === selectedType;
    return matchesSearch && matchesType;
  });

  const getTypeColor = (type: string) => {
    const colors = {
      'CSC': 'bg-blue-500',
      'तहसील': 'bg-green-500',
      'RTO': 'bg-purple-500',
      'पंचायत': 'bg-orange-500',
      'बैंक': 'bg-red-500',
      'पोस्ट ऑफिस': 'bg-indigo-500'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-500';
  };

  const isOpen = (timings: string) => {
    return Math.random() > 0.3;
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold nava-gradient-text font-devanagari mb-2">
          सरकारी कार्यालय 🏢
        </h1>
        <p className="text-muted-foreground font-devanagari">
          आपके नजदीकी सरकारी कार्यालयों की जानकारी
        </p>
      </div>

      {/* Search and Filter */}
      <Card className="nava-card mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="कार्यालय या सेवा खोजें..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 font-devanagari"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              {officeTypes.map((type) => (
                <Button
                  key={type}
                  variant={selectedType === type ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedType(type)}
                  className="font-devanagari"
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Offices List */}
      <div className="space-y-4">
        {filteredOffices.map((office) => (
          <Card key={office.id} className="nava-card hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex items-start space-x-3">
                  <div className={`w-12 h-12 ${getTypeColor(office.type)} rounded-lg flex items-center justify-center`}>
                    <Building className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg font-devanagari">
                      {office.name}
                    </CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="secondary" className="font-devanagari">
                        {office.type}
                      </Badge>
                      <Badge 
                        variant={isOpen(office.timings) ? 'default' : 'destructive'}
                        className="font-devanagari"
                      >
                        {isOpen(office.timings) ? 'खुला है' : 'बंद है'}
                      </Badge>
                    </div>
                  </div>
                </div>
                {office.distance && (
                  <div className="text-right">
                    <p className="text-sm font-medium text-primary">{office.distance}</p>
                    <p className="text-xs text-muted-foreground font-devanagari">दूरी</p>
                  </div>
                )}
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="font-devanagari">{office.address}</p>
                        <p className="text-muted-foreground font-devanagari">
                          {office.district}, {office.state}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center text-sm">
                      <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{office.phone}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="font-devanagari">{office.timings}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="font-devanagari">{office.services.length} सेवाएं</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-sm mb-2 font-devanagari">उपलब्ध सेवाएं:</h4>
                  <div className="flex flex-wrap gap-1">
                    {office.services.slice(0, 4).map((service, index) => (
                      <Badge key={index} variant="outline" className="text-xs font-devanagari">
                        {service}
                      </Badge>
                    ))}
                    {office.services.length > 4 && (
                      <Badge variant="outline" className="text-xs font-devanagari">
                        +{office.services.length - 4} और
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <Button className="nava-button-primary flex-1 sm:flex-none">
                    दिशा पाएं
                  </Button>
                  <Button variant="outline" className="font-devanagari">
                    कॉल करें
                  </Button>
                  <Button variant="outline" className="font-devanagari">
                    विस्तार देखें
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredOffices.length === 0 && (
        <Card className="nava-card">
          <CardContent className="p-8 text-center">
            <Building className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2 font-devanagari">कोई कार्यालय नहीं मिला</h3>
            <p className="text-muted-foreground font-devanagari">
              अपने खोज शब्द बदलकर फिर कोशिश करें
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};