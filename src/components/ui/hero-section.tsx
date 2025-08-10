import { Button } from "@/components/ui/button";
import { Play, MessageCircle, BookOpen, Music } from "lucide-react";
import heroImage from "@/assets/hero-divine-light.jpg";

interface HeroSectionProps {
  onAuthClick: () => void;
}

export function HeroSection({ onAuthClick }: HeroSectionProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Divine light breaking through clouds" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/40 to-primary/60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-background/10 via-transparent to-accent/10"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-accent rounded-full animate-float opacity-60"></div>
      <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-primary-glow rounded-full animate-glow"></div>
      <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-accent/50 rounded-full animate-float animation-delay-1000"></div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-white drop-shadow-lg">Welcome to</span>
            <br />
            <span className="bg-gradient-divine bg-clip-text text-transparent animate-divine-pulse">
              ELOHIM HUB
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Your sacred digital sanctuary for spiritual growth, community connection, 
            and divine content. Experience faith like never before.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              onClick={onAuthClick}
              size="lg" 
              className="bg-gradient-divine hover:shadow-golden text-primary-foreground px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Begin Your Journey
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm px-8 py-4 text-lg transition-all duration-300"
            >
              <Play className="w-5 h-5 mr-2" />
              Watch Introduction
            </Button>
          </div>

          {/* Feature Highlights */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-3 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <p className="text-white/80 font-medium">Sacred Chat</p>
            </div>
            
            <div className="text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-3 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Play className="w-8 h-8 text-white" />
              </div>
              <p className="text-white/80 font-medium">Divine Videos</p>
            </div>
            
            <div className="text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-3 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <Music className="w-8 h-8 text-white" />
              </div>
              <p className="text-white/80 font-medium">Worship Music</p>
            </div>
            
            <div className="text-center group cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-3 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <p className="text-white/80 font-medium">Sacred Library</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}