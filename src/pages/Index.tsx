import { useState } from "react";
import { Navigation } from "@/components/ui/navigation";
import { HeroSection } from "@/components/ui/hero-section";
import { FeaturesSection } from "@/components/ui/features-section";
import { AuthModal } from "@/components/ui/auth-modal";
import { Footer } from "@/components/ui/footer";

const Index = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleAuthClick = () => {
    setIsAuthModalOpen(true);
  };

  const handleCloseAuth = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation onAuthClick={handleAuthClick} />
      <HeroSection onAuthClick={handleAuthClick} />
      <FeaturesSection onAuthClick={handleAuthClick} />
      <Footer />
      <AuthModal isOpen={isAuthModalOpen} onClose={handleCloseAuth} />
    </div>
  );
};

export default Index;
