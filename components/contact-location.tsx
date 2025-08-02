"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Globe, 
  MessageSquare, 
  Navigation,
  Building2,
  Calendar,
  ExternalLink
} from "lucide-react";

interface ContactInfo {
  type: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  description?: string;
}

interface OperationalHour {
  day: string;
  hours: string;
  status: "open" | "closed" | "limited";
}

const contactData: ContactInfo[] = [
  {
    type: "Alamat",
    value: "Jl. Diponegoro No. 6, Pekanbaru, Riau 28111",
    icon: <MapPin className="h-5 w-5" />,
    color: "text-red-600",
    description: "Kantor Pusat Diskominfo Pekanbaru"
  },
  {
    type: "Telepon",
    value: "(0761) 21546",
    icon: <Phone className="h-5 w-5" />,
    color: "text-green-600",
    description: "Layanan informasi dan pengaduan"
  },
  {
    type: "Email",
    value: "info@diskominfo.pekanbaru.go.id",
    icon: <Mail className="h-5 w-5" />,
    color: "text-blue-600",
    description: "Email resmi untuk korespondensi"
  },
  {
    type: "Website",
    value: "www.diskominfo.pekanbaru.go.id",
    icon: <Globe className="h-5 w-5" />,
    color: "text-purple-600",
    description: "Portal resmi Diskominfo Pekanbaru"
  }
];

const operationalHours: OperationalHour[] = [
  { day: "Senin", hours: "08:00 - 16:00", status: "open" },
  { day: "Selasa", hours: "08:00 - 16:00", status: "open" },
  { day: "Rabu", hours: "08:00 - 16:00", status: "open" },
  { day: "Kamis", hours: "08:00 - 16:00", status: "open" },
  { day: "Jumat", hours: "08:00 - 11:30", status: "limited" },
  { day: "Sabtu", hours: "Tutup", status: "closed" },
  { day: "Minggu", hours: "Tutup", status: "closed" }
];

const quickServices = [
  {
    name: "Call Center",
    number: "0761-123456",
    description: "Bantuan 24/7",
    available: true
  },
  {
    name: "WhatsApp",
    number: "+62 812-3456-7890",
    description: "Chat langsung",
    available: true
  },
  {
    name: "Live Chat",
    number: "Website",
    description: "Support online",
    available: true
  }
];

export default function ContactLocation() {
  const getCurrentDayStatus = () => {
    const today = new Date().getDay();
    const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const currentDay = dayNames[today];
    const todaySchedule = operationalHours.find(schedule => schedule.day === currentDay);
    return todaySchedule;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "open":
        return <Badge className="bg-green-100 text-green-700 border-green-200">Buka</Badge>;
      case "limited":
        return <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">Terbatas</Badge>;
      case "closed":
        return <Badge className="bg-red-100 text-red-700 border-red-200">Tutup</Badge>;
      default:
        return null;
    }
  };

  const todayStatus = getCurrentDayStatus();

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Kontak & Lokasi
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Hubungi kami untuk informasi lebih lanjut atau kunjungi kantor kami
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Details */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Building2 className="h-5 w-5 mr-2 text-blue-600" />
                  Informasi Kontak
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contactData.map((contact, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className={`${contact.color} mt-1`}>
                        {contact.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-900">{contact.type}</div>
                        <div className="text-gray-700 break-all">{contact.value}</div>
                        {contact.description && (
                          <div className="text-sm text-gray-500 mt-1">{contact.description}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Operating Hours */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-green-600" />
                    Jam Operasional
                  </div>
                  {todayStatus && getStatusBadge(todayStatus.status)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {operationalHours.map((schedule, index) => (
                    <div 
                      key={index} 
                      className={`flex justify-between items-center p-2 rounded ${
                        todayStatus?.day === schedule.day 
                          ? 'bg-blue-50 border border-blue-200' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <span className={`font-medium ${
                        todayStatus?.day === schedule.day ? 'text-blue-900' : 'text-gray-700'
                      }`}>
                        {schedule.day}
                      </span>
                      <div className="flex items-center space-x-2">
                        <span className={`${
                          todayStatus?.day === schedule.day ? 'text-blue-800' : 'text-gray-600'
                        }`}>
                          {schedule.hours}
                        </span>
                        {todayStatus?.day === schedule.day && (
                          <Calendar className="h-4 w-4 text-blue-600" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <div className="text-sm text-blue-800">
                    <strong>Catatan:</strong> Layanan online tersedia 24/7. 
                    Untuk layanan darurat, hubungi call center kami.
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Contact Services */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2 text-purple-600" />
                  Layanan Cepat
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-3">
                  {quickServices.map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:shadow-sm transition-shadow">
                      <div>
                        <div className="font-medium text-gray-900">{service.name}</div>
                        <div className="text-sm text-gray-600">{service.description}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-700">{service.number}</div>
                        <Badge 
                          className={`text-xs ${
                            service.available 
                              ? 'bg-green-100 text-green-700 border-green-200' 
                              : 'bg-gray-100 text-gray-700 border-gray-200'
                          }`}
                        >
                          {service.available ? 'Tersedia' : 'Offline'}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Map and Location */}
          <div className="space-y-6">
            {/* Google Maps Embed */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Navigation className="h-5 w-5 mr-2 text-red-600" />
                  Lokasi Kantor
                </CardTitle>
              </CardHeader>
              <CardContent>
                {/* Google Maps Iframe */}
                <div className="relative w-full h-64 lg:h-80 rounded-lg overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.6601750764447!2d101.44253731475394!3d0.5070718997024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31d5a8f5b5b5b5b5%3A0x5b5b5b5b5b5b5b5b!2sJl.%20Diponegoro%20No.6%2C%20Senapelan%2C%20Kec.%20Senapelan%2C%20Kota%20Pekanbaru%2C%20Riau%2028111!5e0!3m2!1sen!2sid!4v1635000000000!5m2!1sen!2sid"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Lokasi Diskominfo Pekanbaru"
                  />
                </div>
                
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Koordinat:</span>
                    <span className="text-sm font-mono text-gray-800">0.5071°N, 101.4447°E</span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                      <Navigation className="h-4 w-4 mr-2" />
                      Petunjuk Arah
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Buka di Maps
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Transportation Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Akses Transportasi</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <div className="text-2xl mb-1">🚌</div>
                      <div className="text-sm font-medium text-gray-900">Trans Metro</div>
                      <div className="text-xs text-gray-600">Halte Diponegoro</div>
                    </div>
                    
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <div className="text-2xl mb-1">🚗</div>
                      <div className="text-sm font-medium text-gray-900">Parkir</div>
                      <div className="text-xs text-gray-600">Tersedia gratis</div>
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                    <strong>Tips:</strong> Kantor berada di pusat kota, mudah diakses dengan berbagai moda transportasi. 
                    Parkir tersedia di area belakang gedung.
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}