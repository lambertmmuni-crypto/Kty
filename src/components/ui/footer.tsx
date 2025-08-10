import { Heart, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-sm">E</span>
              </div>
              <span className="text-2xl font-bold">ELOHIM HUB</span>
            </div>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              Your sacred digital sanctuary for spiritual growth, community connection, 
              and divine content. Join thousands of believers in their faith journey.
            </p>
            <div className="flex items-center text-sm text-primary-foreground/80">
              <Heart className="w-4 h-4 mr-2 text-accent" />
              Made with love for the global faith community
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#home" className="hover:text-accent transition-colors">Home</a></li>
              <li><a href="#videos" className="hover:text-accent transition-colors">Videos</a></li>
              <li><a href="#music" className="hover:text-accent transition-colors">Music</a></li>
              <li><a href="#library" className="hover:text-accent transition-colors">Library</a></li>
              <li><a href="#chat" className="hover:text-accent transition-colors">Chat</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Connect</h3>
            <div className="space-y-3 text-primary-foreground/80">
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-3 text-accent" />
                <span className="text-sm">hello@elohimhub.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-3 text-accent" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-3 text-accent" />
                <span className="text-sm">Global Community</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-primary-foreground/80 text-sm">
              © {currentYear} ELOHIM HUB. All rights reserved.
            </div>
            <div className="flex space-x-6 text-sm text-primary-foreground/80">
              <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-accent transition-colors">Community Guidelines</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}