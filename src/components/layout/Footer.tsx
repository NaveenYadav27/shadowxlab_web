import { Link } from "react-router-dom";
import shadowxlabLogo from "@/assets/shadowxlab-logo-full.jpg";

export const Footer = () => {
  return (
    <footer className="border-t border-border/50 bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={shadowxlabLogo} 
                alt="SHADOWXLAB" 
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-muted-foreground max-w-md mb-4">
              Enterprise-inspired simulation training. No vendor affiliation. No placement guarantees.
            </p>
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <a href="https://shadowxlab.com" target="_blank" rel="noopener noreferrer" className="block hover:text-primary transition-colors">
                shadowxlab.com
              </a>
              <a href="mailto:join@shadowxlab.com" className="block hover:text-primary transition-colors">
                join@shadowxlab.com
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-sm tracking-wider mb-4">TRAINING</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/bootcamp" className="hover:text-primary transition-colors">Bootcamp</Link></li>
              <li><Link to="/free-intro" className="hover:text-primary transition-colors">Free Intro</Link></li>
              <li><Link to="/soc-curriculum" className="hover:text-primary transition-colors">SOC Curriculum</Link></li>
              <li><Link to="/curriculum" className="hover:text-primary transition-colors">All Courses</Link></li>
              <li><Link to="/labs" className="hover:text-primary transition-colors">Labs</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About</Link></li>
              <li>
                <a href="https://shadowxlab.academy/careers" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  Cybersecurity Career Roadmap
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-display font-semibold text-sm tracking-wider mb-4">CONNECT</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="https://www.instagram.com/shadowxlab27" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors">
                  Instagram @shadowxlab27
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@shadowxLab-vyuh" target="_blank" rel="noopener noreferrer" className="hover:text-red-400 transition-colors">
                  YouTube @shadowxLab-vyuh
                </a>
              </li>
              <li>
                <a href="https://t.me/ShadowXLab27" target="_blank" rel="noopener noreferrer" className="hover:text-sky-400 transition-colors">
                  Telegram @ShadowXLab27
                </a>
              </li>
              <li>
                <a href="mailto:join@shadowxlab.com" className="hover:text-primary transition-colors">
                  join@shadowxlab.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} SHADOWXLAB® Centre for Cybersecurity Excellence. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-xs text-muted-foreground">
              <a href="mailto:join@shadowxlab.com?subject=Privacy%20Policy%20Request" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="mailto:join@shadowxlab.com?subject=Terms%20of%20Service%20Request" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="mailto:join@shadowxlab.com" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
