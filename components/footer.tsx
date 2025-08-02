"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  Shield,
  FileText,
  AlertTriangle,
  Users,
  Building2,
  Globe,
  Clock,
  ChevronRight
} from "lucide-react";
import Image from "next/image";

interface FooterLink {
  name: string;
  href: string;
  icon?: React.ReactNode;
  isExternal?: boolean;
  badge?: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const footerSections: FooterSection[] = [
  {
    title: "Layanan Publik",
    links: [
      { name: "PPID (Pejabat Pengelola Informasi dan Dokumentasi)", href: "/ppid", icon: <FileText className="h-4 w-4" />, badge: "Wajib" },
      { name: "Whistleblowing System", href: "/whistleblowing", icon: <AlertTriangle className="h-4 w-4" />, badge: "Rahasia" },
      { name: "Layanan Pengaduan Online", href: "/pengaduan", icon: <Mail className="h-4 w-4" /> },
      { name: "Survei Kepuasan Masyarakat", href: "/survei", icon: <Users className="h-4 w-4" /> },
      { name: "Zona Integritas", href: "/zona-integritas", icon: <Shield className="h-4 w-4" />, badge: "WBK" }
    ]
  },
  {
    title: "Informasi",
    links: [
      { name: "Profil Diskominfo", href: "/profil" },
      { name: "Struktur Organisasi", href: "/struktur" },
      { name: "Visi & Misi", href: "/visi-misi" },
      { name: "Tugas & Fungsi", href: "/tugas-fungsi" },
      { name: "Rencana Strategis", href: "/renstra" }
    ]
  },
  {
    title: "Publikasi",
    links: [
      { name: "Berita Terkini", href: "/berita" },
      { name: "Pengumuman", href: "/pengumuman" },
      { name: "Agenda Kegiatan", href: "/agenda" },
      { name: "Galeri Foto", href: "/galeri" },
      { name: "Dokumen Publik", href: "/dokumen" }
    ]
  },
  {
    title: "Regulasi",
    links: [
      { name: "Peraturan Daerah", href: "/perda", isExternal: true },
      { name: "Peraturan Walikota", href: "/perwali", isExternal: true },
      { name: "Standar Operasional Prosedur", href: "/sop" },
      { name: "Maklumat Pelayanan", href: "/maklumat" },
      { name: "Kebijakan Privasi", href: "/privacy-policy" }
    ]
  }
];

const socialMediaLinks = [
  {
    name: "Facebook",
    href: "https://facebook.com/diskominfopekanbaru",
    icon: <Facebook className="h-5 w-5" />,
    color: "hover:text-blue-600",
    followers: "12.5K"
  },
  {
    name: "Twitter",
    href: "https://twitter.com/diskominfopku",
    icon: <Twitter className="h-5 w-5" />,
    color: "hover:text-sky-500",
    followers: "8.2K"
  },
  {
    name: "Instagram",
    href: "https://instagram.com/diskominfopekanbaru",
    icon: <Instagram className="h-5 w-5" />,
    color: "hover:text-pink-600",
    followers: "15.7K"
  },
  {
    name: "YouTube",
    href: "https://youtube.com/diskominfopekanbaru",
    icon: <Youtube className="h-5 w-5" />,
    color: "hover:text-red-600",
    followers: "5.1K"
  }
];

const quickContacts = [
  {
    type: "Alamat",
    value: "Jl. Diponegoro No. 6, Pekanbaru, Riau 28111",
    icon: <MapPin className="h-4 w-4" />
  },
  {
    type: "Telepon",
    value: "(0761) 21546",
    icon: <Phone className="h-4 w-4" />
  },
  {
    type: "Email",
    value: "info@diskominfo.pekanbaru.go.id",
    icon: <Mail className="h-4 w-4" />
  }
];

const importantLinks = [
  { name: "Pemerintah Kota Pekanbaru", href: "https://pekanbaru.go.id", isExternal: true },
  { name: "Kominfo RI", href: "https://kominfo.go.id", isExternal: true },
  { name: "Satu Data Indonesia", href: "https://data.go.id", isExternal: true },
  { name: "LAPOR!", href: "https://lapor.go.id", isExternal: true }
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Top Section - Logo and Description */}
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">DISKOMINFO</h3>
                <p className="text-sm text-gray-400">Kota Pekanbaru</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">
              Dinas Komunikasi dan Informatika Kota Pekanbaru berkomitmen memberikan pelayanan terbaik 
              dalam bidang komunikasi, informatika, dan statistik untuk masyarakat Pekanbaru.
            </p>
            
            {/* Quick Contact */}
            <div className="space-y-2">
              {quickContacts.map((contact, index) => (
                <div key={index} className="flex items-start space-x-2 text-sm">
                  <div className="text-gray-400 mt-0.5">{contact.icon}</div>
                  <div>
                    <span className="text-gray-400">{contact.type}:</span>
                    <span className="text-gray-300 ml-1">{contact.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Links Sections */}
          <div className="lg:col-span-3">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {footerSections.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                  <h4 className="text-lg font-semibold mb-4 text-white">{section.title}</h4>
                  <ul className="space-y-2">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a 
                          href={link.href}
                          className="text-gray-300 hover:text-white transition-colors duration-200 text-sm flex items-start group"
                          target={link.isExternal ? "_blank" : "_self"}
                          rel={link.isExternal ? "noopener noreferrer" : ""}
                        >
                          <div className="flex items-center flex-1">
                            {link.icon && (
                              <span className="mr-2 text-gray-400 group-hover:text-white transition-colors">
                                {link.icon}
                              </span>
                            )}
                            <span className="group-hover:translate-x-1 transition-transform duration-200">
                              {link.name}
                            </span>
                            {link.isExternal && (
                              <ExternalLink className="h-3 w-3 ml-1 text-gray-500" />
                            )}
                          </div>
                          {link.badge && (
                            <Badge className="ml-2 text-xs bg-blue-600 text-white border-blue-500">
                              {link.badge}
                            </Badge>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-6 lg:mb-0">
              <h4 className="text-lg font-semibold mb-4">Ikuti Kami</h4>
              <div className="flex space-x-4">
                {socialMediaLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center space-x-2 p-3 bg-gray-800 rounded-lg transition-all duration-200 hover:bg-gray-700 ${social.color} group`}
                  >
                    <span className="group-hover:scale-110 transition-transform duration-200">
                      {social.icon}
                    </span>
                    <div className="hidden sm:block">
                      <div className="text-sm font-medium">{social.name}</div>
                      <div className="text-xs text-gray-400">{social.followers} followers</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Important External Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4">Link Terkait</h4>
              <div className="grid grid-cols-2 gap-2">
                {importantLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-300 hover:text-white transition-colors duration-200 flex items-center group"
                  >
                    <ChevronRight className="h-3 w-3 mr-1 group-hover:translate-x-1 transition-transform duration-200" />
                    {link.name}
                    <ExternalLink className="h-3 w-3 ml-1 text-gray-500" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Statistics and Updates */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-gray-800 rounded-lg">
              <div className="text-2xl font-bold text-blue-400 mb-1">24/7</div>
              <div className="text-sm text-gray-300">Layanan Online</div>
            </div>
            <div className="text-center p-4 bg-gray-800 rounded-lg">
              <div className="text-2xl font-bold text-green-400 mb-1">99.9%</div>
              <div className="text-sm text-gray-300">Uptime Server</div>
            </div>
            <div className="text-center p-4 bg-gray-800 rounded-lg">
              <div className="text-2xl font-bold text-purple-400 mb-1">50K+</div>
              <div className="text-sm text-gray-300">Pengguna Aktif</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 bg-gray-950">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between text-sm">
            <div className="mb-4 lg:mb-0">
              <p className="text-gray-400">
                © {currentYear} Dinas Komunikasi dan Informatika Kota Pekanbaru. 
                <span className="text-gray-300"> Hak Cipta Dilindungi.</span>
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <div className="flex items-center space-x-4 text-gray-400">
                <a href="/privacy-policy" className="hover:text-white transition-colors">
                  Kebijakan Privasi
                </a>
                <span>•</span>
                <a href="/terms-of-service" className="hover:text-white transition-colors">
                  Syarat & Ketentuan
                </a>
                <span>•</span>
                <a href="/sitemap" className="hover:text-white transition-colors">
                  Peta Situs
                </a>
              </div>
              
              <div className="flex items-center space-x-2 text-gray-400">
                <Clock className="h-4 w-4" />
                <span>Update terakhir: {new Date().toLocaleDateString('id-ID')}</span>
              </div>
            </div>
          </div>
          
          {/* Disclaimer */}
          <div className="mt-4 pt-4 border-t border-gray-800">
            <div className="text-xs text-gray-500 leading-relaxed">
              <strong className="text-gray-400">Disclaimer:</strong> 
              Informasi yang disajikan dalam website ini adalah untuk kepentingan umum dan bersifat informatif. 
              Dinas Komunikasi dan Informatika Kota Pekanbaru tidak bertanggung jawab atas kerugian atau kerusakan 
              yang timbul akibat penggunaan informasi dari website ini. Untuk informasi resmi dan terkini, 
              silakan hubungi langsung kantor kami atau verifikasi melalui saluran komunikasi resmi.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}