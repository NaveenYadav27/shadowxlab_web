// SHADOWXLAB - Centre for Cybersecurity Excellence - Welcome Page
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { CyberGrid, GlowOrb, FloatingParticles, DataStreams, CircuitLines } from "@/components/ui/CyberGrid";
import { cn } from "@/lib/utils";
import { 
  Shield, ChevronRight, LogIn, LogOut, Settings, Menu, X,
  Target, Eye, Heart, Zap, Users, Award, BookOpen, Lock, Quote
} from "lucide-react";
import shadowxLabLogo from "@/assets/shadowxlab-logo-full.jpg";
import { CredibilitySection } from "@/components/sections/CredibilitySection";
import { MentorSection } from "@/components/sections/MentorSection";

const navLinks = [
  { label: "Curriculum", path: "/curriculum" },
  { label: "Labs", path: "/labs" },
  { label: "Cyber Range", path: "/cyber-range" },
  { label: "Reviews", path: "/reviews" },
  { label: "Mentor", path: "/mentor" },
  { label: "Dashboard", path: "/dashboard" },
  { label: "About", path: "/about" },
];

const testimonials = [
  {
    name: "Harsh Singh Rajput",
    role: "Cybersecurity - SOC Analyst",
    quote: "He teaches using real-world examples, which makes every concept easy to understand. His way of explaining things makes learning smooth and enjoyable.",
    avatar: "HS"
  },
  {
    name: "Balaji G",
    role: "Cybersecurity - SOC Analyst",
    quote: "You explained every concept very clearly with real-time examples, which made learning easy and interesting. Your teaching style is friendly and motivating, and it helped us gain confidence in the subject.",
    avatar: "BG"
  },
  {
    name: "Anish Kumar",
    role: "Cybersecurity - SOC Analyst",
    quote: "Every topic is explained clearly and in detail, making complex concepts easy to understand. The instructor takes time to address each student's doubts one-on-one. The learning environment is very supportive.",
    avatar: "AK"
  },
  {
    name: "Aluru Venkata Abhinava Sujeevan",
    role: "Cybersecurity - SOC Analyst",
    quote: "The way sir explains concepts are next level, even the most complex topic in networking is explained clearly with most relevant real life examples which helps me understand the concept very clearly.",
    avatar: "AV"
  },
  {
    name: "Akshat Sahu",
    role: "Cyber Security",
    quote: "It has been a truly enriching experience. The way the concepts were explained—striking a perfect balance between theoretical understanding and practical application—greatly helped us grasp the topics more effectively.",
    avatar: "AS"
  },
  {
    name: "Sukanya Budala",
    role: "Cyber Security",
    quote: "The hands-on labs sessions have helped me retain the concepts for a longer time, and the breakout room sessions have improved my communication skills. The training was well-structured and engaging.",
    avatar: "SB"
  }
];

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const Index = () => {
  const { user, isAdmin, signOut, loading: authLoading } = useAuth();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 md:gap-4">
            <div className="relative">
              <img 
                src={shadowxLabLogo} 
                alt="SHADOWXLAB" 
                className="w-14 h-14 md:w-[80px] md:h-[80px] object-contain drop-shadow-[0_0_15px_hsl(var(--primary)/0.5)]" 
              />
              <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full -z-10" />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-display font-bold text-lg md:text-2xl tracking-tight text-glow">
                SHADOW<span className="text-primary">X</span>LAB
              </h1>
              <p className="text-xs md:text-sm font-medium text-primary/80 tracking-wide">Centre for Cybersecurity Excellence</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          {/* Right side - Status & Auth */}
          <div className="flex items-center gap-2 md:gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-muted-foreground">Online</span>
            </div>
            <div className="hidden md:block font-mono text-sm text-muted-foreground">
              {currentTime.toLocaleTimeString('en-IN', { hour12: false })}
            </div>
            
            {!authLoading && (
              user ? (
                <div className="flex items-center gap-2">
                  {isAdmin && (
                    <Link to="/admin">
                      <Button variant="ghost" size="sm" className="text-primary hidden sm:flex">
                        <Settings className="w-4 h-4 mr-1" />
                        Admin
                      </Button>
                    </Link>
                  )}
                  <Button variant="outline" size="sm" onClick={handleSignOut}>
                    <LogOut className="w-4 h-4 sm:mr-1" />
                    <span className="hidden sm:inline">Sign Out</span>
                  </Button>
                </div>
              ) : (
                <Link to="/login">
                  <Button size="sm" className="bg-primary text-primary-foreground">
                    <LogIn className="w-4 h-4 sm:mr-1" />
                    <span className="hidden sm:inline">Sign In</span>
                  </Button>
                </Link>
              )
            )}

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-3 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Enhanced Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/20 to-background" />
        <CyberGrid className="absolute inset-0" animated />
        <FloatingParticles className="absolute inset-0" count={30} />
        <DataStreams className="absolute inset-0 opacity-30" />
        <CircuitLines className="absolute inset-0" />
        <GlowOrb className="top-1/4 left-1/4 animate-pulse" size="lg" />
        <GlowOrb className="bottom-1/3 right-1/3" size="md" />
        <GlowOrb className="top-1/2 right-1/4 opacity-30" size="sm" />

        <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div 
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6 md:mb-8"
            >
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Welcome to SHADOWXLAB</span>
            </motion.div>

            <motion.h1 
              variants={fadeInUp}
              className="font-display text-4xl sm:text-5xl md:text-7xl font-bold mb-4 md:mb-6 leading-tight"
            >
              Centre for
              <span className="block text-primary text-glow">Cybersecurity Excellence</span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-8"
            >
              Enterprise Cybersecurity Simulation & Mentorship Platform. SOC-first learning,
              real-world scenarios, and security before tools — serious learners only.
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="text-xl md:text-2xl font-display font-semibold text-primary/80 mb-8 md:mb-12"
            >
              Empower • Illuminate • Uphold
            </motion.div>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/curriculum">
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground glow-primary px-6 md:px-8 py-5 md:py-6 text-base md:text-lg">
                  Explore Training Program
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/cyber-range">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary/30 px-6 md:px-8 py-5 md:py-6 text-base md:text-lg">
                  Enter SOC Simulator
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
            <div className="w-1 h-2 rounded-full bg-primary animate-pulse" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24 bg-secondary/20 relative">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                About <span className="text-primary">SHADOWXLAB</span>
              </h2>
              <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div variants={fadeInUp} className="space-y-4 md:space-y-6">
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  ShadowXLab is an Enterprise Cybersecurity Simulation & Mentorship Platform 
                  dedicated to bridging the gap between theoretical knowledge and operational expertise 
                  in security operations.
                </p>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  Our training programs — SOC Analyst, CCNA Networking, Microsoft Security, ITSM, and 
                  Linux Security — are designed from the ground up with a security-first mindset, 
                  taking learners from zero knowledge to job-ready professionals through hands-on, 
                  consequence-driven simulations.
                </p>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                  We believe security before tools, scenarios before theory, and judgment before 
                  memorization — preparing analysts for the actual pressures and decisions they'll 
                  face in real-world Security Operations Centers.
                </p>
              </motion.div>

              <motion.div variants={fadeInUp} className="grid grid-cols-2 gap-3 md:gap-4">
                <StatCard icon={Users} value="500+" label="Students Trained" />
                <StatCard icon={Award} value="95%" label="Placement Rate" />
                <StatCard icon={BookOpen} value="50+" label="Hands-on Labs" />
                <StatCard icon={Lock} value="100%" label="Industry Aligned" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission, Vision, Values Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <CyberGrid className="absolute inset-0 opacity-30" />
        
        <motion.div 
          className="container mx-auto px-4 relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            <motion.div variants={fadeInUp}>
              <MVVCard
                icon={Target}
                title="Our Mission"
                description="To democratize cybersecurity education by providing accessible, hands-on training that transforms beginners into skilled SOC Analysts capable of defending organizations against modern cyber threats."
                gradient="from-primary/20 to-primary/5"
              />
            </motion.div>

            <motion.div variants={fadeInUp}>
              <MVVCard
                icon={Eye}
                title="Our Vision"
                description="To become the global leader in immersive cybersecurity training, creating a new generation of security professionals who are not just technically proficient but also ethically grounded and industry-ready."
                gradient="from-success/20 to-success/5"
              />
            </motion.div>

            <motion.div variants={fadeInUp}>
              <MVVCard
                icon={Heart}
                title="Our Values"
                description="Excellence in education, integrity in practice, innovation in methodology, and commitment to student success. We believe in teaching security the right way—visual first, explained before used, and always realistic."
                gradient="from-warning/20 to-warning/5"
              />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Core Principles Section */}
      <section className="py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Our <span className="text-primary">Core Principles</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every aspect of our training is built on these foundational principles
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
              {[
                { title: "Visual First", description: "Everything is shown before it's explained. See it, then understand it." },
                { title: "Explained Before Used", description: "No blind actions. Every tool and concept is understood before application." },
                { title: "Guided → Independent", description: "Gradual autonomy. Start with hand-holding, end with confidence." },
                { title: "Realistic But Safe", description: "Real-world scenarios in a controlled, legal, and ethical environment." },
                { title: "No Half-Baked Steps", description: "Every click has context. Every action has purpose and meaning." },
                { title: "One Evolving SOC", description: "No siloed topics. Learn in a unified, progressive environment." },
              ].map((principle, index) => (
                <motion.div key={principle.title} variants={fadeInUp}>
                  <PrincipleCard title={principle.title} description={principle.description} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <GlowOrb className="top-1/4 right-0" size="lg" />
        
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                What Our <span className="text-primary">Students Say</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Hear from our graduates who transformed their careers with SHADOWXLAB
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-10">
              {testimonials.map((testimonial, index) => (
                <motion.div key={testimonial.name} variants={fadeInUp}>
                  <TestimonialCard {...testimonial} />
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeInUp} className="text-center">
              <Link to="/reviews">
                <Button variant="outline" size="lg" className="border-primary/30">
                  View All 100+ Student Reviews
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Credibility Section - Certificate */}
      <CredibilitySection />

      {/* About the Mentor - Faculty Profile */}
      <MentorSection />

      {/* CTA Section */}
      <section className="py-16 md:py-24 relative overflow-hidden bg-secondary/20">
        <GlowOrb className="top-0 left-1/4" size="lg" />
        <GlowOrb className="bottom-0 right-1/4" size="md" />
        
        <motion.div 
          className="container mx-auto px-4 relative z-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2 variants={fadeInUp} className="font-display text-3xl md:text-4xl font-bold mb-4 md:mb-6">
              Ready to Begin Your
              <span className="text-primary block">Cybersecurity Journey?</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-muted-foreground mb-6 md:mb-8">
              Join SHADOWXLAB and transform from a complete beginner to a 
              job-ready SOC Analyst through our immersive training program.
            </motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/curriculum">
                <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground glow-primary px-8">
                  <Zap className="w-5 h-5 mr-2" />
                  Start Learning Today
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary/30 px-8">
                  Learn More About Us
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 md:py-12 border-t border-border/50 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6 mb-6">
            <div className="flex items-center gap-3">
              <img src={shadowxLabLogo} alt="SHADOWXLAB" className="w-10 h-10 md:w-12 md:h-12 object-contain" />
              <div>
                <span className="font-display font-bold text-sm md:text-base">SHADOWXLAB</span>
                <p className="text-xs text-muted-foreground">Enterprise Cybersecurity Simulation & Mentorship Platform</p>
              </div>
            </div>
            
            <div className="flex items-center gap-5 text-sm text-muted-foreground">
              <a href="https://www.instagram.com/shadowxlab27" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-pink-400 transition-colors group">
                <svg className="w-4 h-4 text-pink-400/70 group-hover:text-pink-400 transition-colors" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                Instagram
              </a>
              <a href="https://www.youtube.com/@shadowxLab-vyuh" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-red-400 transition-colors group">
                <svg className="w-4 h-4 text-red-400/70 group-hover:text-red-400 transition-colors" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                YouTube
              </a>
              <a href="https://t.me/ShadowXLab27" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-sky-400 transition-colors group">
                <svg className="w-4 h-4 text-sky-400/70 group-hover:text-sky-400 transition-colors" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                Telegram
              </a>
              <a href="mailto:join@shadowxlab.com" className="flex items-center gap-1.5 hover:text-primary transition-colors group">
                <svg className="w-4 h-4 text-primary/70 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                join@shadowxlab.com
              </a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-border/30">
            <div className="text-xs text-muted-foreground/60">
              Designed & Led by Naveen Kumar Yadav Loya — Co-Founder & Principal Mentor
            </div>
            <div className="text-xs md:text-sm text-muted-foreground">
              © {new Date().getFullYear()} SHADOWXLAB® Centre for Cybersecurity Excellence. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Stat Card Component
interface StatCardProps {
  icon: React.ElementType;
  value: string;
  label: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon: Icon, value, label }) => (
  <div className="p-4 md:p-6 rounded-xl bg-card/50 border border-border/50 backdrop-blur-sm text-center hover-scale">
    <Icon className="w-6 h-6 md:w-8 md:h-8 text-primary mx-auto mb-2 md:mb-3" />
    <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">{value}</div>
    <div className="text-xs md:text-sm text-muted-foreground">{label}</div>
  </div>
);

// Mission/Vision/Values Card Component
interface MVVCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  gradient: string;
}

const MVVCard: React.FC<MVVCardProps> = ({ icon: Icon, title, description, gradient }) => (
  <div className={cn(
    "p-6 md:p-8 rounded-2xl border border-border/50 backdrop-blur-sm h-full",
    "bg-gradient-to-br hover-scale",
    gradient
  )}>
    <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4 md:mb-6">
      <Icon className="w-6 h-6 md:w-8 md:h-8 text-primary" />
    </div>
    <h3 className="font-display text-xl md:text-2xl font-bold mb-3 md:mb-4">{title}</h3>
    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{description}</p>
  </div>
);

// Principle Card Component
interface PrincipleCardProps {
  title: string;
  description: string;
}

const PrincipleCard: React.FC<PrincipleCardProps> = ({ title, description }) => (
  <div className="p-5 md:p-6 rounded-xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all hover-scale h-full">
    <h3 className="font-display font-semibold text-base md:text-lg mb-2 text-primary">{title}</h3>
    <p className="text-xs md:text-sm text-muted-foreground">{description}</p>
  </div>
);

// Testimonial Card Component
interface TestimonialCardProps {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ name, role, quote, avatar }) => (
  <div className="p-6 md:p-8 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm h-full flex flex-col hover-scale">
    <Quote className="w-8 h-8 text-primary/30 mb-4" />
    <p className="text-sm md:text-base text-muted-foreground leading-relaxed flex-1 mb-6">
      "{quote}"
    </p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/20 flex items-center justify-center">
        <span className="text-sm md:text-base font-bold text-primary">{avatar}</span>
      </div>
      <div>
        <div className="font-semibold text-sm md:text-base">{name}</div>
        <div className="text-xs md:text-sm text-muted-foreground">{role}</div>
      </div>
    </div>
  </div>
);

export default Index;
