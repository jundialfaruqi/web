"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  CreditCard, 
  Building, 
  Users, 
  MapPin, 
  Briefcase,
  GraduationCap,
  Heart,
  ExternalLink,
  CheckCircle,
  XCircle,
  Clock
} from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  status: 'online' | 'offline' | 'maintenance';
  category: string;
  link: string;
}

const services: ServiceItem[] = [
  {
    id: '1',
    title: 'e-KTP',
    description: 'Permohonan dan perpanjangan Kartu Tanda Penduduk elektronik',
    icon: <CreditCard className="h-8 w-8" />,
    status: 'online',
    category: 'Kependudukan',
    link: '/layanan/e-ktp'
  },
  {
    id: '2',
    title: 'Surat Izin Usaha',
    description: 'Pengurusan izin usaha dan perdagangan online',
    icon: <Briefcase className="h-8 w-8" />,
    status: 'online',
    category: 'Perizinan',
    link: '/layanan/surat-izin-usaha'
  },
  {
    id: '3',
    title: 'Akta Kelahiran',
    description: 'Permohonan akta kelahiran dan surat keterangan lahir',
    icon: <Users className="h-8 w-8" />,
    status: 'online',
    category: 'Kependudukan',
    link: '/layanan/akta-kelahiran'
  },
  {
    id: '4',
    title: 'IMB',
    description: 'Izin Mendirikan Bangunan untuk konstruksi dan renovasi',
    icon: <Building className="h-8 w-8" />,
    status: 'maintenance',
    category: 'Perizinan',
    link: '/layanan/imb'
  },
  {
    id: '5',
    title: 'Surat Domisili',
    description: 'Surat keterangan domisili usaha dan tempat tinggal',
    icon: <MapPin className="h-8 w-8" />,
    status: 'online',
    category: 'Kependudukan',
    link: '/layanan/surat-domisili'
  },
  {
    id: '6',
    title: 'Legalisir Ijazah',
    description: 'Legalisir dokumen pendidikan dan sertifikat',
    icon: <GraduationCap className="h-8 w-8" />,
    status: 'offline',
    category: 'Pendidikan',
    link: '/layanan/legalisir-ijazah'
  },
  {
    id: '7',
    title: 'BPJS Kesehatan',
    description: 'Pendaftaran dan informasi layanan kesehatan',
    icon: <Heart className="h-8 w-8" />,
    status: 'online',
    category: 'Kesehatan',
    link: '/layanan/bpjs-kesehatan'
  },
  {
    id: '8',
    title: 'Surat Keterangan',
    description: 'Berbagai jenis surat keterangan resmi',
    icon: <FileText className="h-8 w-8" />,
    status: 'online',
    category: 'Administrasi',
    link: '/layanan/surat-keterangan'
  }
];

function getStatusBadge(status: string) {
  switch (status) {
    case 'online':
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
          <CheckCircle className="h-3 w-3 mr-1" />
          Online
        </Badge>
      );
    case 'offline':
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100">
          <XCircle className="h-3 w-3 mr-1" />
          Offline
        </Badge>
      );
    case 'maintenance':
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">
          <Clock className="h-3 w-3 mr-1" />
          Maintenance
        </Badge>
      );
    default:
      return null;
  }
}

function getStatusColor(status: string) {
  switch (status) {
    case 'online':
      return 'border-green-200 hover:border-green-300';
    case 'offline':
      return 'border-red-200 hover:border-red-300';
    case 'maintenance':
      return 'border-yellow-200 hover:border-yellow-300';
    default:
      return 'border-gray-200';
  }
}

export default function PublicServices() {
  const onlineServices = services.filter(service => service.status === 'online').length;
  const totalServices = services.length;

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Layanan Publik Online
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
            Akses mudah dan cepat untuk berbagai layanan pemerintahan Kota Pekanbaru
          </p>
          
          {/* Service Status Summary */}
          <div className="flex justify-center items-center space-x-6 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{onlineServices}</div>
              <div className="text-sm text-gray-600">Layanan Online</div>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{totalServices}</div>
              <div className="text-sm text-gray-600">Total Layanan</div>
            </div>
            <div className="w-px h-12 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">24/7</div>
              <div className="text-sm text-gray-600">Akses Portal</div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service) => (
            <Card 
              key={service.id} 
              className={`group cursor-pointer transition-all duration-300 hover:shadow-lg ${getStatusColor(service.status)}`}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                    <div className="text-blue-600">
                      {service.icon}
                    </div>
                  </div>
                  {getStatusBadge(service.status)}
                </div>
                <CardTitle className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 line-clamp-2">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    {service.category}
                  </span>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-blue-600 hover:text-blue-700 p-0 h-auto"
                    disabled={service.status === 'offline'}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Access Portal */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Portal Layanan Terpadu
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Akses semua layanan pemerintahan dalam satu platform terintegrasi. 
              Daftar sekali untuk menggunakan semua layanan yang tersedia.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 px-8">
                <ExternalLink className="mr-2 h-5 w-5" />
                Buka Portal Layanan
              </Button>
              <Button variant="outline" size="lg" className="px-8">
                Panduan Penggunaan
              </Button>
            </div>
            
            {/* Service Categories */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-100">
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">Kependudukan</div>
                <div className="text-sm text-gray-600">4 Layanan</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">Perizinan</div>
                <div className="text-sm text-gray-600">2 Layanan</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">Kesehatan</div>
                <div className="text-sm text-gray-600">1 Layanan</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-gray-900">Lainnya</div>
                <div className="text-sm text-gray-600">1 Layanan</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}