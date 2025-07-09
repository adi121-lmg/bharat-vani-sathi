import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  MapPin, 
  Calendar, 
  Phone, 
  ExternalLink,
  Filter,
  Briefcase,
  Clock,
  Users
} from "lucide-react";

interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  posts: number;
  lastDate: string;
  phone: string;
  salary: string;
  qualification: string;
  category: "सरकारी" | "रेलवे" | "बैंक" | "पुलिस" | "शिक्षा";
}

export const Jobs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('सभी');

  const jobs: Job[] = [
    {
      id: '1',
      title: 'रेलवे ग्रुप डी भर्ती',
      department: 'भारतीय रेलवे',
      location: 'पूरे भारत में',
      posts: 62907,
      lastDate: '2024-12-15',
      phone: '1800-111-139',
      salary: '₹18,000 - ₹22,000',
      qualification: '10वीं पास',
      category: 'रेलवे'
    },
    {
      id: '2',
      title: 'पुलिस कांस्टेबल भर्ती',
      department: 'उत्तर प्रदेश पुलिस',
      location: 'उत्तर प्रदेश',
      posts: 25000,
      lastDate: '2024-11-30',
      phone: '0522-2238891',
      salary: '₹21,700 - ₹69,100',
      qualification: '12वीं पास',
      category: 'पुलिस'
    },
    {
      id: '3',
      title: 'SBI क्लर्क भर्ती',
      department: 'भारतीय स्टेट बैंक',
      location: 'राष्ट्रीय',
      posts: 8773,
      lastDate: '2024-12-05',
      phone: '1800-425-3800',
      salary: '₹17,900 - ₹63,200',
      qualification: 'स्नातक',
      category: 'बैंक'
    },
    {
      id: '4',
      title: 'प्राथमिक शिक्षक भर्ती',
      department: 'राजस्थान शिक्षा विभाग',
      location: 'राजस्थान',
      posts: 31000,
      lastDate: '2024-11-25',
      phone: '0141-2706106',
      salary: '₹23,700 - ₹75,100',
      qualification: 'B.Ed',
      category: 'शिक्षा'
    },
    {
      id: '5',
      title: 'डाक विभाग MTS भर्ती',
      department: 'भारतीय डाक सेवा',
      location: 'महाराष्ट्र सर्कल',
      posts: 2421,
      lastDate: '2024-12-10',
      phone: '022-22694354',
      salary: '₹18,000 - ₹22,000',
      qualification: '10वीं पास',
      category: 'सरकारी'
    }
  ];

  const categories = ['सभी', 'सरकारी', 'रेलवे', 'बैंक', 'पुलिस', 'शिक्षा'];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'सभी' || job.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getDaysLeft = (lastDate: string) => {
    const today = new Date();
    const deadline = new Date(lastDate);
    const diffTime = deadline.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getBadgeColor = (daysLeft: number) => {
    if (daysLeft <= 5) return 'destructive';
    if (daysLeft <= 15) return 'secondary';
    return 'default';
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold nava-gradient-text font-devanagari mb-2">
          सरकारी नौकरी खोजें 💼
        </h1>
        <p className="text-muted-foreground font-devanagari">
          ताज़ा सरकारी भर्तियों की पूरी जानकारी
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
                  placeholder="नौकरी, विभाग या स्थान खोजें..."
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

      {/* Jobs Grid */}
      <div className="space-y-4">
        {filteredJobs.map((job) => {
          const daysLeft = getDaysLeft(job.lastDate);
          return (
            <Card key={job.id} className="nava-card hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg font-devanagari text-primary">
                      {job.title}
                    </CardTitle>
                    <p className="text-muted-foreground font-devanagari">{job.department}</p>
                  </div>
                  <Badge variant={getBadgeColor(daysLeft)} className="font-devanagari">
                    {daysLeft > 0 ? `${daysLeft} दिन बचे` : 'समाप्त'}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="font-devanagari">{job.location}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Users className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="font-devanagari">{job.posts.toLocaleString()} पद</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Briefcase className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="font-devanagari">{job.salary}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="font-devanagari">
                        अंतिम तारीख: {new Date(job.lastDate).toLocaleDateString('hi-IN')}
                      </span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span>{job.phone}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="font-devanagari">योग्यता: {job.qualification}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <Button className="nava-button-primary flex-1 sm:flex-none">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    आवेदन करें
                  </Button>
                  <Button variant="outline" className="font-devanagari">
                    विस्तार देखें
                  </Button>
                  <Button variant="outline" className="font-devanagari">
                    शेयर करें
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredJobs.length === 0 && (
        <Card className="nava-card">
          <CardContent className="p-8 text-center">
            <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2 font-devanagari">कोई नौकरी नहीं मिली</h3>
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
            <h3 className="font-semibold mb-2 font-devanagari">नौकरी खोजने में मदद चाहिए?</h3>
            <p className="text-sm text-muted-foreground mb-4 font-devanagari">
              NAVA से पूछें - "सरकारी नौकरी कैसे पाएं?" या "मेरी योग्यता के लिए कौन सी नौकरी सही है?"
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