import { Shield } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-primary" />
              <div>
                <span className="font-display font-bold text-lg tracking-wider">
                  SHADOW<span className="text-primary">X</span>LAB
                </span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-md mb-4">
              Centre for Cybersecurity Excellence. Training the next generation of SOC analysts through immersive, 
              visual cyber range experiences.
            </p>
            <p className="text-sm font-display text-primary tracking-wider">
              Empower • Illuminate • Uphold
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm tracking-wider mb-4">TRAINING</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/curriculum" className="hover:text-primary transition-colors">Full Curriculum</Link></li>
              <li><Link to="/cyber-range" className="hover:text-primary transition-colors">Cyber Range</Link></li>
              <li><Link to="/modules/1" className="hover:text-primary transition-colors">Start Learning</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About Program</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-display font-semibold text-sm tracking-wider mb-4">RESOURCES</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Career Guide</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Certifications</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Support</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © 2024 SHADOWXLAB. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
