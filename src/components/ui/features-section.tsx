import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageCircle, Play, Music, BookOpen, Users, Heart } from "lucide-react";
import videoIcon from "@/assets/icon-video.jpg";
import musicIcon from "@/assets/icon-music.jpg";
import chatIcon from "@/assets/icon-chat.jpg";
import libraryIcon from "@/assets/icon-library.jpg";

interface FeaturesSectionProps {
  onAuthClick: () => void;
}

export function FeaturesSection({ onAuthClick }: FeaturesSectionProps) {
  const features = [
    {
      icon: chatIcon,
      title: "Sacred Chat",
      description: "Connect with fellow believers in real-time. Share prayers, encouragement, and build meaningful spiritual relationships.",
      highlight: "Real-time messaging with divine purpose",
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: videoIcon,
      title: "Divine Videos",
      description: "Access sermons, teachings, and spiritual documentaries. Watch live streams and join virtual worship sessions.",
      highlight: "HD streaming with heavenly content",
      color: "from-purple-500 to-pink-600"
    },
    {
      icon: musicIcon,
      title: "Worship Music",
      description: "Immerse yourself in gospel, hymns, and contemporary Christian music. Create playlists for your spiritual journey.",
      highlight: "High-quality audio for worship",
      color: "from-green-500 to-blue-600"
    },
    {
      icon: libraryIcon,
      title: "Sacred Library",
      description: "Read biblical literature, devotionals, and spiritual growth books. Access a vast collection of sacred texts.",
      highlight: "Digital library of divine wisdom",
      color: "from-orange-500 to-red-600"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gradient-peaceful">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Sacred Features
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience faith through our comprehensive platform designed for spiritual growth and community connection.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={feature.title} className="group cursor-pointer transition-all duration-300 hover:shadow-divine border-0 bg-card/50 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-start space-x-6">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-peaceful group-hover:shadow-divine transition-all duration-300 group-hover:scale-110">
                      <img 
                        src={feature.icon} 
                        alt={feature.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-3 text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="inline-flex items-center text-sm font-medium text-accent">
                      <Heart className="w-4 h-4 mr-2" />
                      {feature.highlight}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Community Stats */}
        <div className="bg-card rounded-3xl p-8 shadow-peaceful">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <p className="text-muted-foreground">Active Believers</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">5K+</div>
              <p className="text-muted-foreground">Hours of Content</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-glow mb-2">100+</div>
              <p className="text-muted-foreground">Countries Reached</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to join our sacred community?
          </h3>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Start your spiritual journey today and connect with believers worldwide.
          </p>
          <Button 
            onClick={onAuthClick}
            size="lg" 
            className="bg-gradient-primary hover:shadow-divine px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
          >
            <Users className="w-5 h-5 mr-2" />
            Join ELOHIM HUB
          </Button>
        </div>
      </div>
    </section>
  );
}