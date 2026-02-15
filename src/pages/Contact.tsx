import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Mail, Globe, MessageCircle, Instagram, Youtube, Send } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Contact <span className="text-primary">ShadowXLab</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-3xl">
                Serious about starting your cybersecurity career? Have questions about the training program, 
                enrollment process, or enterprise training partnerships? Reach out through any of the channels below.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">
                Get in <span className="text-primary">Touch</span>
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <ContactCard
                  icon={Mail}
                  title="Email"
                  value="join@shadowxlab.com"
                  href="mailto:join@shadowxlab.com"
                  description="For enrollment enquiries, enterprise training, and partnership discussions."
                />
                <ContactCard
                  icon={Globe}
                  title="Website"
                  value="shadowxlab.com"
                  href="https://shadowxlab.com"
                  description="Explore the full training platform, curriculum, and simulator environment."
                />
                <ContactCard
                  icon={MessageCircle}
                  title="Telegram"
                  value="@ShadowXLab27"
                  href="https://t.me/ShadowXLab27"
                  description="Join our Telegram community for updates, discussions, and peer learning."
                />
                <ContactCard
                  icon={Instagram}
                  title="Instagram"
                  value="@shadowxlab27"
                  href="https://www.instagram.com/shadowxlab27"
                  description="Behind-the-scenes training content, student achievements, and platform updates."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <ContactCard
                  icon={Youtube}
                  title="YouTube"
                  value="@shadowxLab-vyuh"
                  href="https://www.youtube.com/@shadowxLab-vyuh"
                  description="Training previews, cybersecurity concepts, and platform walkthroughs."
                />
                <div className="p-6 rounded-xl bg-background border border-primary/30">
                  <h3 className="font-semibold mb-2 text-primary">Enterprise Training</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Looking for corporate cybersecurity training? We offer customized programs for enterprise 
                    SOC teams, including onboarding simulations, compliance training, and incident response drills.
                  </p>
                  <a href="mailto:join@shadowxlab.com?subject=Enterprise Training Enquiry">
                    <Button className="bg-primary text-primary-foreground">
                      <Send className="w-4 h-4 mr-2" />
                      Enquire Now
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
                Frequently Asked <span className="text-primary">Questions</span>
              </h2>
              <div className="space-y-4">
                <FAQ question="Do I need any prior technical knowledge?" answer="No. The training is designed for complete beginners — from 12th standard graduates with zero cybersecurity, networking, or Linux knowledge. We start from absolute zero." />
                <FAQ question="Is this an online or offline program?" answer="ShadowXLab provides online, mentor-led training with interactive simulations. You access the full platform remotely with live mentorship support." />
                <FAQ question="How long does the complete training take?" answer="The full 19-module SOC analyst training program is designed to be completed over several weeks with consistent daily practice. Exact duration depends on your pace and commitment level." />
                <FAQ question="Do you provide placement assistance?" answer="We focus on making you job-ready through practical skills. Our graduates demonstrate operational competency that employers actively seek. Placement support is provided based on your performance and commitment." />
                <FAQ question="What tools will I learn to operate?" answer="Microsoft Sentinel (SIEM), Defender XDR (EDR), Entra ID (IAM), Microsoft Purview (DLP), plus GRC dashboards, risk registers, and compliance workflows used in enterprise environments." />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Ready to Start?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Explore the curriculum, read student reviews, or reach out directly.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/curriculum">
                <Button size="lg" className="bg-primary text-primary-foreground">View Curriculum</Button>
              </Link>
              <Link to="/reviews">
                <Button size="lg" variant="outline" className="border-primary/30">Student Reviews</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          { "@type": "Question", "name": "Do I need prior technical knowledge for ShadowXLab?", "acceptedAnswer": { "@type": "Answer", "text": "No. The training starts from absolute zero — no prerequisites except commitment." }},
          { "@type": "Question", "name": "What tools will I learn in SOC analyst training?", "acceptedAnswer": { "@type": "Answer", "text": "Microsoft Sentinel, Defender XDR, Entra ID, Microsoft Purview, plus GRC dashboards and compliance workflows." }},
          { "@type": "Question", "name": "Is ShadowXLab online or offline?", "acceptedAnswer": { "@type": "Answer", "text": "Online, mentor-led training with interactive simulations accessible remotely." }}
        ]
      })}} />
    </div>
  );
};

const ContactCard = ({ icon: Icon, title, value, href, description }: { icon: any; title: string; value: string; href: string; description: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="p-6 rounded-xl bg-background border border-border/50 hover:border-primary/30 transition-all block">
    <div className="flex items-center gap-3 mb-2">
      <Icon className="w-5 h-5 text-primary" />
      <h3 className="font-semibold">{title}</h3>
    </div>
    <p className="text-primary text-sm font-medium mb-2">{value}</p>
    <p className="text-xs text-muted-foreground">{description}</p>
  </a>
);

const FAQ = ({ question, answer }: { question: string; answer: string }) => (
  <div className="p-5 rounded-xl bg-card/50 border border-border/50">
    <h3 className="font-semibold text-sm mb-2">{question}</h3>
    <p className="text-sm text-muted-foreground">{answer}</p>
  </div>
);

export default Contact;
