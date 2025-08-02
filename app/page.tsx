import Navbar from "../components/navbar";
import HeroSection from "../components/hero-section";
import PublicServices from "../components/public-services";
import NewsAnnouncements from "../components/news-announcements";
import StatisticsInfo from "../components/statistics-info";
import ContactLocation from "../components/contact-location";
import Footer from "../components/footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PublicServices />
      <NewsAnnouncements />
      <StatisticsInfo />
      <ContactLocation />
      <Footer />
    </div>
  );
}
