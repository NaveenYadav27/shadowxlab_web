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
            <p className="text-sm text-muted-foreground max-w-md mb-3">
              Enterprise Cybersecurity Simulation & Mentorship Platform. SOC-first learning with real-world scenarios — serious learners only.
            </p>
            <p className="text-sm font-display text-primary tracking-wider mb-4">
              Empower • Illuminate • Uphold
            </p>

            {/* Contact Details */}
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
              <li><Link to="/curriculum" className="hover:text-primary transition-colors">Full Curriculum</Link></li>
              <li><Link to="/curriculum?course=linux" className="hover:text-primary transition-colors">Linux Security</Link></li>
              <li><Link to="/cyber-range" className="hover:text-primary transition-colors">Cyber Range</Link></li>
              <li><Link to="/modules/1" className="hover:text-primary transition-colors">Start Learning</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">About Program</Link></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-display font-semibold text-sm tracking-wider mb-4">CONNECT</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>
                <a href="https://www.instagram.com/shadowxlab27" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-pink-400 transition-colors group">
                  <svg className="w-4 h-4 text-pink-400/70 group-hover:text-pink-400 transition-colors" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                  Instagram @shadowxlab27
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@shadowxLab-vyuh" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-red-400 transition-colors group">
                  <svg className="w-4 h-4 text-red-400/70 group-hover:text-red-400 transition-colors" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  YouTube @shadowxLab-vyuh
                </a>
              </li>
              <li>
                <a href="https://t.me/ShadowXLab27" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-sky-400 transition-colors group">
                  <svg className="w-4 h-4 text-sky-400/70 group-hover:text-sky-400 transition-colors" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                  Telegram @ShadowXLab27
                </a>
              </li>
              <li>
                <a href="mailto:join@shadowxlab.com" className="flex items-center gap-2.5 hover:text-primary transition-colors group">
                  <svg className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  join@shadowxlab.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col items-center gap-3 mb-6">
            <p className="text-xs text-muted-foreground/60 text-center">
              Designed & Led by Naveen Kumar Yadav Loya — Co-Founder & Principal Mentor
            </p>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} SHADOWXLAB® Centre for Cybersecurity Excellence. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-xs text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="mailto:join@shadowxlab.com" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
