"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Calendar, Clock, ExternalLink, Megaphone, FileText, ArrowRight } from "lucide-react";

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  readTime: string;
}

interface AnnouncementItem {
  id: number;
  title: string;
  content: string;
  date: string;
  priority: "high" | "medium" | "low";
  type: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: "Pekanbaru Raih Penghargaan Smart City Terbaik 2024",
    excerpt: "Kota Pekanbaru berhasil meraih penghargaan Smart City terbaik tingkat nasional berkat inovasi teknologi informasi yang terintegrasi.",
    image: "/api/placeholder/400/250",
    date: "2024-12-20",
    category: "Prestasi",
    readTime: "3 menit"
  },
  {
    id: 2,
    title: "Peluncuran Aplikasi Mobile Layanan Publik Terbaru",
    excerpt: "Diskominfo Pekanbaru meluncurkan aplikasi mobile terbaru untuk memudahkan akses layanan publik bagi seluruh warga.",
    image: "/api/placeholder/400/250",
    date: "2024-12-18",
    category: "Teknologi",
    readTime: "5 menit"
  },
  {
    id: 3,
    title: "Workshop Digital Literacy untuk UMKM Pekanbaru",
    excerpt: "Program pelatihan literasi digital untuk pelaku UMKM guna meningkatkan kemampuan pemasaran online dan digitalisasi bisnis.",
    image: "/api/placeholder/400/250",
    date: "2024-12-15",
    category: "Pelatihan",
    readTime: "4 menit"
  },
  {
    id: 4,
    title: "Infrastruktur Fiber Optik Mencapai 95% Wilayah Kota",
    excerpt: "Pembangunan infrastruktur fiber optik di Kota Pekanbaru telah mencapai 95% dari total wilayah untuk mendukung konektivitas digital.",
    image: "/api/placeholder/400/250",
    date: "2024-12-12",
    category: "Infrastruktur",
    readTime: "6 menit"
  }
];

const announcementsData: AnnouncementItem[] = [
  {
    id: 1,
    title: "Pemeliharaan Server Portal Layanan Online",
    content: "Akan dilakukan pemeliharaan server pada tanggal 25 Desember 2024, pukul 01.00 - 05.00 WIB. Layanan online akan terganggu sementara.",
    date: "2024-12-20",
    priority: "high",
    type: "Maintenance"
  },
  {
    id: 2,
    title: "Pendaftaran Program Magang Teknologi 2025",
    content: "Dibuka pendaftaran program magang di bidang teknologi informasi untuk mahasiswa semester 6-8. Kuota terbatas 50 peserta.",
    date: "2024-12-18",
    priority: "medium",
    type: "Rekrutmen"
  },
  {
    id: 3,
    title: "Update Kebijakan Keamanan Data Pribadi",
    content: "Telah diperbarui kebijakan keamanan dan perlindungan data pribadi sesuai dengan regulasi terbaru pemerintah.",
    date: "2024-12-15",
    priority: "medium",
    type: "Kebijakan"
  }
];

export default function NewsAnnouncements() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % newsData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % newsData.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + newsData.length) % newsData.length);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500";
      case "medium":
        return "bg-yellow-500";
      default:
        return "bg-green-500";
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Berita & Pengumuman
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Dapatkan informasi terkini seputar perkembangan teknologi dan layanan publik di Kota Pekanbaru
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* News Carousel - 2/3 width */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
                <FileText className="h-6 w-6 mr-2 text-blue-600" />
                Berita Terbaru
              </h3>
              <p className="text-gray-600">Informasi dan perkembangan terkini</p>
            </div>

            {/* Carousel Container */}
            <div 
              className="relative bg-white rounded-2xl shadow-lg overflow-hidden"
              onMouseEnter={() => setIsAutoPlay(false)}
              onMouseLeave={() => setIsAutoPlay(true)}
            >
              <div className="relative h-96 lg:h-[450px]">
                {newsData.map((news, index) => (
                  <div
                    key={news.id}
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      index === currentSlide ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="grid md:grid-cols-2 h-full">
                      {/* Image */}
                      <div className="relative">
                        <Image
                          src={news.image}
                          alt={news.title}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-blue-600 text-white">
                            {news.category}
                          </Badge>
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="p-6 lg:p-8 flex flex-col justify-center">
                        <div className="flex items-center text-sm text-gray-500 mb-3">
                          <Calendar className="h-4 w-4 mr-1" />
                          <span className="mr-4">{formatDate(news.date)}</span>
                          <Clock className="h-4 w-4 mr-1" />
                          <span>{news.readTime}</span>
                        </div>
                        
                        <h4 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 leading-tight">
                          {news.title}
                        </h4>
                        
                        <p className="text-gray-600 mb-6 leading-relaxed">
                          {news.excerpt}
                        </p>
                        
                        <Button className="self-start bg-blue-600 hover:bg-blue-700">
                          Baca Selengkapnya
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
              >
                <ChevronLeft className="h-5 w-5 text-gray-700" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
              >
                <ChevronRight className="h-5 w-5 text-gray-700" />
              </button>

              {/* Dots Indicator */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                {newsData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-200 ${
                      index === currentSlide
                        ? "bg-blue-600 scale-110"
                        : "bg-white/60 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Link to Full News Portal */}
            <div className="mt-6 text-center">
              <Button variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                Lihat Semua Berita
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Announcements Sidebar - 1/3 width */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
                <Megaphone className="h-6 w-6 mr-2 text-orange-600" />
                Pengumuman Penting
              </h3>
              <p className="text-gray-600">Informasi penting untuk diketahui</p>
            </div>

            <div className="space-y-4">
              {announcementsData.map((announcement) => (
                <Card key={announcement.id} className="hover:shadow-md transition-shadow duration-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <div className={`w-3 h-3 rounded-full ${getPriorityColor(announcement.priority)} mr-2`} />
                          <Badge variant="outline" className="text-xs">
                            {announcement.type}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg leading-tight">
                          {announcement.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">
                      {announcement.content}
                    </p>
                    <div className="flex items-center text-xs text-gray-500">
                      <Calendar className="h-3 w-3 mr-1" />
                      <span>{formatDate(announcement.date)}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Link to All Announcements */}
            <div className="mt-6">
              <Button variant="outline" className="w-full border-orange-600 text-orange-600 hover:bg-orange-50">
                Lihat Semua Pengumuman
                <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}