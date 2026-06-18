import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PresentationSection from './components/PresentationSection';
import DestinationsSection from './components/DestinationsSection';
import RecommendationSection from './components/RecommendationSection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import ChatbotWidget from './components/ChatbotWidget';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-900 text-white overflow-x-hidden">
      <Header />
      <HeroSection />
      <PresentationSection />
      <DestinationsSection />
      <RecommendationSection />
      <BookingSection />
      <Footer />
      <ChatbotWidget />
    </div>
  );
}
