"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, MapPin, Building2, Wifi, TrendingUp, BarChart3, PieChart, Activity } from "lucide-react";

interface StatItem {
  id: number;
  title: string;
  value: number;
  unit: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  growth?: number;
}

interface ChartData {
  label: string;
  value: number;
  color: string;
}

const statisticsData: StatItem[] = [
  {
    id: 1,
    title: "Total Penduduk",
    value: 1126000,
    unit: "jiwa",
    icon: <Users className="h-8 w-8" />,
    color: "bg-blue-500",
    description: "Jumlah penduduk Kota Pekanbaru",
    growth: 2.3
  },
  {
    id: 2,
    title: "Kecamatan",
    value: 12,
    unit: "kecamatan",
    icon: <MapPin className="h-8 w-8" />,
    color: "bg-green-500",
    description: "Wilayah administratif kecamatan"
  },
  {
    id: 3,
    title: "Kelurahan",
    value: 83,
    unit: "kelurahan",
    icon: <Building2 className="h-8 w-8" />,
    color: "bg-purple-500",
    description: "Total kelurahan di Pekanbaru"
  },
  {
    id: 4,
    title: "Cakupan Internet",
    value: 95,
    unit: "%",
    icon: <Wifi className="h-8 w-8" />,
    color: "bg-orange-500",
    description: "Persentase cakupan internet",
    growth: 5.2
  }
];

const chartData: ChartData[] = [
  { label: "Layanan Online", value: 85, color: "bg-blue-500" },
  { label: "Infrastruktur IT", value: 78, color: "bg-green-500" },
  { label: "Digital Literacy", value: 72, color: "bg-purple-500" },
  { label: "E-Government", value: 88, color: "bg-orange-500" }
];

const serviceUsageData = [
  { month: "Jan", users: 45000 },
  { month: "Feb", users: 52000 },
  { month: "Mar", users: 48000 },
  { month: "Apr", users: 61000 },
  { month: "May", users: 58000 },
  { month: "Jun", users: 67000 }
];

export default function StatisticsInfo() {
  const [animatedValues, setAnimatedValues] = useState<{ [key: number]: number }>({});
  const [isVisible, setIsVisible] = useState(false);

  // Counter animation effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('statistics-section');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    statisticsData.forEach((stat) => {
      let start = 0;
      const end = stat.value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setAnimatedValues(prev => ({ ...prev, [stat.id]: end }));
          clearInterval(timer);
        } else {
          setAnimatedValues(prev => ({ ...prev, [stat.id]: Math.floor(start) }));
        }
      }, 16);
    });
  }, [isVisible]);

  const formatNumber = (num: number, unit: string) => {
    if (unit === "jiwa" && num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K`;
    }
    return num.toString();
  };

  const maxUsage = Math.max(...serviceUsageData.map(d => d.users));

  return (
    <section id="statistics-section" className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Statistik Kota Pekanbaru
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Data dan informasi statistik terkini tentang perkembangan Kota Pekanbaru
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-12">
          {statisticsData.map((stat) => (
            <Card key={stat.id} className="relative overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.color} text-white p-3 rounded-lg`}>
                    {stat.icon}
                  </div>
                  {stat.growth && (
                    <Badge className="bg-green-100 text-green-700 border-green-200">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +{stat.growth}%
                    </Badge>
                  )}
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                    {formatNumber(animatedValues[stat.id] || 0, stat.unit)}
                    <span className="text-lg lg:text-xl text-gray-500 ml-1">
                      {stat.unit}
                    </span>
                  </h3>
                  <p className="text-sm font-medium text-gray-700">{stat.title}</p>
                  <p className="text-xs text-gray-500">{stat.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Progress Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
                Indeks Smart City
              </CardTitle>
              <p className="text-sm text-gray-600">
                Pencapaian berbagai aspek smart city di Pekanbaru
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {chartData.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">
                        {item.label}
                      </span>
                      <span className="text-sm font-bold text-gray-900">
                        {item.value}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${item.color} transition-all duration-1000 ease-out`}
                        style={{
                          width: isVisible ? `${item.value}%` : '0%'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Usage Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2 text-green-600" />
                Penggunaan Layanan Online
              </CardTitle>
              <p className="text-sm text-gray-600">
                Tren penggunaan layanan digital 6 bulan terakhir
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Simple Bar Chart */}
                <div className="flex items-end justify-between h-32 border-b border-gray-200">
                  {serviceUsageData.map((data, index) => (
                    <div key={index} className="flex flex-col items-center space-y-2">
                      <div
                        className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-t transition-all duration-1000 ease-out w-8"
                        style={{
                          height: isVisible ? `${(data.users / maxUsage) * 100}%` : '0%'
                        }}
                      />
                      <span className="text-xs font-medium text-gray-600">
                        {data.month}
                      </span>
                    </div>
                  ))}
                </div>
                
                {/* Chart Legend */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-blue-500 rounded mr-2" />
                    <span className="text-gray-600">Pengguna Aktif</span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-gray-900">
                      {formatNumber(serviceUsageData[serviceUsageData.length - 1].users, "")}+
                    </span>
                    <span className="text-gray-600 ml-1">bulan ini</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-blue-50 rounded-xl">
            <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
            <div className="text-gray-700 font-medium">Layanan Online</div>
            <div className="text-sm text-gray-600">Tersedia sepanjang waktu</div>
          </div>
          
          <div className="text-center p-6 bg-green-50 rounded-xl">
            <div className="text-3xl font-bold text-green-600 mb-2">150+</div>
            <div className="text-gray-700 font-medium">Jenis Layanan</div>
            <div className="text-sm text-gray-600">Layanan publik digital</div>
          </div>
          
          <div className="text-center p-6 bg-purple-50 rounded-xl">
            <div className="text-3xl font-bold text-purple-600 mb-2">98%</div>
            <div className="text-gray-700 font-medium">Kepuasan</div>
            <div className="text-sm text-gray-600">Rating pengguna layanan</div>
          </div>
        </div>
      </div>
    </section>
  );
}