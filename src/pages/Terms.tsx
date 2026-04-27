// Terms & Conditions — ShadowXLab Cyber Operations Training Platform
// Customized for shadowxlab.com (long-format cohort programs, enterprise simulation,
// AstraNova environment, university partnerships, demo access).
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ShieldCheck, FileText, Mail } from "lucide-react";
import { useEffect } from "react";

const EFFECTIVE_DATE = "27 April 2026";

const sections = [
  { id: "introduction", label: "1. Introduction" },
  { id: "definitions", label: "2. Definitions" },
  { id: "eligibility", label: "3. Eligibility & Account Registration" },
  { id: "enrollment", label: "4. Enrollment, Cohorts & Access Tiers" },
  { id: "demo-access", label: "5. Free Demo & Trial Access" },
  { id: "fees", label: "6. Fees, Taxes & Payment" },
  { id: "refunds", label: "7. Refunds & Cancellations" },
  { id: "conduct", label: "8. Acceptable Use & Learner Conduct" },
  { id: "labs", label: "9. Simulated Environments & Lab Boundaries" },
  { id: "ip", label: "10. Intellectual Property" },
  { id: "ai", label: "11. AI Mentor & Generated Content" },
  { id: "university", label: "12. University & Enterprise Cohorts" },
  { id: "certificates", label: "13. Certificates & Career Outcomes" },
  { id: "privacy", label: "14. Privacy, Telemetry & Research Data" },
  { id: "third-party", label: "15. Third-Party Tools & Integrations" },
  { id: "disclaimers", label: "16. Disclaimers" },
  { id: "liability", label: "17. Limitation of Liability" },
  { id: "indemnity", label: "18. Indemnity" },
  { id: "termination", label: "19. Suspension & Termination" },
  { id: "changes", label: "20. Changes to These Terms" },
  { id: "law", label: "21. Governing Law & Disputes" },
  { id: "contact", label: "22. Contact" },
];

const Terms = () => {
  useEffect(() => {
    document.title = "Terms & Conditions | SHADOWXLAB Cyber Operations Training";
    const desc = "Terms & Conditions for enrollment and use of the SHADOWXLAB Cyber Operations training platform, simulation environments, and cohort programs.";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", desc);
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://shadowxlab.com/terms";
  }, []);

  return (
    <>
      <div className="min-h-screen bg-background flex flex-col">
        <Header />


        <main className="flex-1">
          {/* Hero */}
          <section className="border-b border-border/50 bg-card/30">
            <div className="container mx-auto px-6 py-12 max-w-6xl">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-primary mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                Legal · Platform Agreement
              </div>
              <h1 className="font-display text-4xl md:text-5xl font-bold mb-3">
                Terms &amp; Conditions
              </h1>
              <p className="text-muted-foreground max-w-3xl">
                Governing your registration, enrollment and use of the SHADOWXLAB®
                Cyber Operations training platform — including cohort programs,
                simulation environments, AstraNova investigation labs, AI mentor
                tools, and university partnership tracks.
              </p>
              <p className="text-xs text-muted-foreground/70 mt-4">
                Effective Date: {EFFECTIVE_DATE} · shadowxlab.com
              </p>
            </div>
          </section>

          {/* Body */}
          <section className="container mx-auto px-6 py-12 max-w-6xl grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-10">
            {/* TOC */}
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground mb-3">
                  <FileText className="w-3.5 h-3.5" /> On this page
                </div>
                <ScrollArea className="h-[70vh] pr-3">
                  <ul className="space-y-1.5 text-sm">
                    {sections.map(s => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className="text-muted-foreground hover:text-primary transition-colors block py-0.5"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </aside>

            {/* Content */}
            <article className="prose prose-invert max-w-none prose-headings:font-display prose-headings:scroll-mt-24 prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-3 prose-h2:border-b prose-h2:border-border/50 prose-h2:pb-2 prose-p:text-muted-foreground prose-li:text-muted-foreground prose-strong:text-foreground prose-a:text-primary">
              <h2 id="introduction">1. Introduction</h2>
              <p>
                These Terms &amp; Conditions ("<strong>Terms</strong>") form a binding
                legal agreement between you ("<strong>you</strong>", "<strong>Learner</strong>",
                "<strong>Participant</strong>") and <strong>SHADOWXLAB®
                Centre for Cybersecurity Excellence</strong> ("<strong>ShadowXLab</strong>",
                "<strong>we</strong>", "<strong>us</strong>", "<strong>our</strong>") in
                respect of your access to and use of the websites, applications,
                cohorts, simulators, labs, AI mentor and content delivered through
                <em> shadowxlab.com</em> and any related sub-domains (collectively,
                the "<strong>Platform</strong>").
              </p>
              <p>
                By creating an account, requesting demo access, accepting an
                invitation, enrolling in any program, or otherwise accessing the
                Platform, you confirm that you have read, understood and agreed to
                be bound by these Terms and our Privacy Policy. If you do not
                agree, you must not register or use the Platform.
              </p>

              <h2 id="definitions">2. Definitions</h2>
              <ul>
                <li><strong>Program</strong> — any cohort, bootcamp, foundation track, SOC L1/L2/L3 path, CyberOPS, GRC, ITSM, VAPT or university-aligned course delivered on the Platform.</li>
                <li><strong>Simulation Environment</strong> — the AstraNova, Enterprise OPS, CyberOPS, SOC and other emulated infrastructures provided for training, including lab tools, dashboards and CMDB datasets.</li>
                <li><strong>AI Mentor</strong> — the conversational and generative assistance features powered by third-party AI models surfaced inside the Platform.</li>
                <li><strong>Access Window</strong> — the time-bound period during which you may consume a Program after access has been granted by an authorized administrator.</li>
                <li><strong>Content</strong> — all videos, modules, courseware, slides, datasets, scenarios, scripts, lab playbooks, simulators, telemetry views, exports and assessments made available on the Platform.</li>
              </ul>

              <h2 id="eligibility">3. Eligibility &amp; Account Registration</h2>
              <p>
                You must be at least 16 years of age (or the age of digital
                consent in your jurisdiction, whichever is higher) to register.
                Learners under 18 must have the consent of a parent or legal
                guardian. By registering you confirm that the information you
                provide — including name, email, mobile number, college and
                role — is accurate and current.
              </p>
              <p>
                Each account is personal, non-transferable and limited to a single
                Learner. You are responsible for safeguarding your credentials,
                one-time passcodes and session tokens, and for all activity
                conducted under your account. You must notify us promptly at
                <a href="mailto:join@shadowxlab.com"> join@shadowxlab.com</a> of
                any suspected unauthorised access.
              </p>
              <p>
                We may verify your identity, employer, college or eligibility for
                discounted tracks at any time, and may suspend access pending
                verification.
              </p>

              <h2 id="enrollment">4. Enrollment, Cohorts &amp; Access Tiers</h2>
              <p>
                Enrollment typically follows a two-step flow: (a) you submit an
                enrollment request, reserve a cohort seat, or accept an
                administrator invitation; and (b) an authorised administrator
                reviews and grants access to the relevant Program and modules.
              </p>
              <p>
                Programs on shadowxlab.com are predominantly long-format cohort
                offerings (including but not limited to SOC Analyst tracks,
                CyberOPS, Enterprise OPS, GRC &amp; Compliance, VAPT, ITSM and
                university semester programs). The specific duration, modules,
                live-session schedule, lab inventory, mentor support and Access
                Window applicable to your Program will be communicated at the
                time of enrollment and recorded against your account.
              </p>
              <p>
                Access is tier-based. Higher tiers unlock additional simulators,
                AstraNova investigation environments, AI Mentor allowances,
                wall-mode classrooms, and assessment attempts. We may revise the
                composition of any tier for future enrollments without notice;
                changes do not retroactively reduce the entitlements of Learners
                already granted access for the Program in question.
              </p>

              <h2 id="demo-access">5. Free Demo &amp; Trial Access</h2>
              <p>
                The Platform may offer free introductory sessions, free Linux
                labs, demo seats, recorded walkthroughs and time-boxed trial
                access to selected modules. Demo access is provided on an
                "as-is" basis, may be rate-limited, time-limited (including
                automatic expiry timers), and revoked at our discretion without
                notice.
              </p>
              <p>
                Demo accounts must not be used for production work, recording for
                redistribution, scraping of Content, or evaluation by competing
                training providers. Conversion from demo to a paid Program is
                subject to seat availability and administrator approval.
              </p>

              <h2 id="fees">6. Fees, Taxes &amp; Payment</h2>
              <p>
                Fees for paid Programs are communicated at the time of enrollment
                and are payable in full before access is granted, unless we
                expressly agree an alternative arrangement in writing (for
                example, instalment plans for university or enterprise cohorts).
              </p>
              <p>
                All fees are exclusive of GST and any other applicable taxes,
                gateway charges, currency-conversion fees and bank charges, which
                are payable by you. Regional pricing, scholarships, university
                subsidies and corporate-sponsored seats are offered at our
                discretion and may require eligibility evidence.
              </p>
              <p>
                We may revise pricing for future cohorts at any time without
                notice. Revised pricing does not affect Learners already enrolled
                and granted access for a specific cohort.
              </p>

              <h2 id="refunds">7. Refunds &amp; Cancellations</h2>
              <p>
                Fees are <strong>non-refundable by default</strong>. Refund
                requests are evaluated case-by-case at our sole discretion, and
                approval of one request creates no obligation for future
                requests. Where considered, requests must be submitted in
                writing to <a href="mailto:join@shadowxlab.com">join@shadowxlab.com</a>
                within seven (7) days of access being granted, and only Programs
                with no consumed live sessions, simulators, AI Mentor usage or
                graded assessments will be eligible for review.
              </p>
              <p>
                Where we cancel or reschedule a cohort due to insufficient
                enrollment, mentor unavailability, infrastructure events or
                force majeure, we will at our discretion (i) reschedule you into
                the next available cohort, (ii) issue a credit toward another
                Program of equal value, or (iii) issue a partial or full refund.
              </p>

              <h2 id="conduct">8. Acceptable Use &amp; Learner Conduct</h2>
              <p>You agree that you will not, and will not attempt to:</p>
              <ul>
                <li>Share, sublicense, lease, sell, resell or republish any Content, recordings, lab artefacts, AI Mentor outputs or simulator data.</li>
                <li>Reverse engineer, decompile, scrape, mirror, frame or train external models on the Platform or its Content.</li>
                <li>Bypass authentication, page guards, role-based access controls, demo timers, watermarks or rate limits.</li>
                <li>Use the Platform to harass, defame, dox or threaten other Learners, mentors or staff.</li>
                <li>Upload malware, illegal content, or content that infringes the rights of third parties.</li>
                <li>Use a single account for multiple individuals, or operate Learner accounts on behalf of competing training providers.</li>
              </ul>
              <p>
                Disruptive behaviour during live wall-mode sessions, cohort
                channels or AI Mentor interactions may result in immediate
                access revocation without refund.
              </p>

              <h2 id="labs">9. Simulated Environments &amp; Lab Boundaries</h2>
              <p>
                AstraNova, Enterprise OPS, CyberOPS, SOC simulators, NOC
                topologies and similar environments are <strong>fully simulated
                and emulated for educational purposes</strong>. They do not
                represent real customers, real production systems or live
                threats. Indicators, alerts, CMDB items, vulnerabilities and
                victim/attacker artefacts inside the Platform are synthetic.
              </p>
              <p>
                You agree that you will not use any technique, payload, tool,
                script or knowledge demonstrated on the Platform against any
                system, network, application, account, person or organisation
                that you do not own or for which you do not hold explicit,
                written authorisation. You are solely responsible for compliance
                with all applicable computer-misuse, data-protection and
                cybercrime laws in your jurisdiction.
              </p>

              <h2 id="ip">10. Intellectual Property</h2>
              <p>
                All Content, including curriculum, simulators, lab playbooks,
                AstraNova scenarios, CMDB datasets, course slides, branding,
                logos and the SHADOWXLAB® mark, is owned by or licensed to us
                and is protected by copyright, trademark, database and other
                applicable laws.
              </p>
              <p>
                Subject to your compliance with these Terms and payment of
                applicable fees, we grant you a limited, revocable,
                non-exclusive, non-transferable, non-sublicensable licence to
                access the Content solely for your personal, non-commercial
                learning during the applicable Access Window.
              </p>
              <p>
                You must not record live sessions, screen-capture simulators
                for republication, or create derivative training material from
                our Content without our prior written consent. Notes generated
                by you for personal study are permitted.
              </p>

              <h2 id="ai">11. AI Mentor &amp; Generated Content</h2>
              <p>
                The Platform integrates AI Mentor capabilities powered by
                third-party large language models. AI-generated explanations,
                walkthroughs, summaries, code suggestions and visual aids may
                contain inaccuracies and must be independently verified before
                being relied upon for any operational, examination or
                professional purpose.
              </p>
              <p>
                We may log AI Mentor prompts and responses to improve the
                Platform, prevent abuse, enforce these Terms and meet
                regulatory obligations. Do not submit personal data of third
                parties, client confidential information, regulated data or
                credentials into the AI Mentor.
              </p>

              <h2 id="university">12. University &amp; Enterprise Cohorts</h2>
              <p>
                Where you access the Platform through a university partnership,
                semester program, sponsored bootcamp or enterprise agreement,
                additional terms agreed between us and the sponsoring
                institution may apply (including data sharing of progress,
                attendance, assessments and lab telemetry with the institution).
                In case of conflict, the institutional agreement governs only
                to the extent necessary for the relevant Learners and Program.
              </p>
              <p>
                Sponsored access expires when the underlying institutional
                arrangement ends or when your enrolment with the sponsor ceases.
              </p>

              <h2 id="certificates">13. Certificates &amp; Career Outcomes</h2>
              <p>
                Where a Program issues a certificate, badge or verifiable
                credential, it acknowledges participation or completion of the
                stated criteria only. SHADOWXLAB certificates are not
                equivalent to, and do not substitute for, any vendor or
                industry certification (such as CompTIA, ISC², EC-Council,
                Microsoft, Cisco or similar).
              </p>
              <p>
                We make no guarantee of employment, internship placement,
                interview shortlisting, salary outcome, exam pass or specific
                career progression arising from your participation in any
                Program.
              </p>

              <h2 id="privacy">14. Privacy, Telemetry &amp; Research Data</h2>
              <p>
                Personal information collected during registration, enrolment
                and use of the Platform is processed in accordance with our
                Privacy Policy. The Platform also collects learning telemetry
                — including module progress, lab actions, assessment attempts,
                session duration and AI Mentor usage — to deliver the Program,
                personalise the experience, support mentors and conduct
                anonymised learning-analytics research.
              </p>
              <p>
                Where you participate in research-tagged programs (including
                university research registrations), you consent to the use of
                de-identified data for academic and product-improvement
                research.
              </p>

              <h2 id="third-party">15. Third-Party Tools &amp; Integrations</h2>
              <p>
                Programs may reference or link to third-party tools (such as
                Microsoft Sentinel, Defender, Splunk, Wireshark, Nmap, Burp
                Suite, ServiceNow and similar). These tools are governed by
                their own licences and terms; you are responsible for
                complying with them. We do not warrant the availability,
                accuracy or behaviour of any third-party service.
              </p>

              <h2 id="disclaimers">16. Disclaimers</h2>
              <p>
                The Platform, Content, simulators and AI Mentor are provided on
                an "<strong>as-is</strong>" and "<strong>as-available</strong>"
                basis. We do not warrant uninterrupted or error-free operation,
                that defects will be corrected, or that the Platform will meet
                your specific requirements. To the maximum extent permitted by
                applicable law, we disclaim all implied warranties including
                merchantability, fitness for a particular purpose, accuracy and
                non-infringement.
              </p>

              <h2 id="liability">17. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, the aggregate liability
                of SHADOWXLAB, its affiliates, directors, officers, employees,
                mentors and contractors arising out of or relating to your use
                of the Platform shall not exceed the fees actually paid by you
                for the specific Program giving rise to the claim in the twelve
                (12) months preceding the event.
              </p>
              <p>
                In no event shall we be liable for any indirect, incidental,
                special, consequential, exemplary or punitive damages,
                including loss of profits, data, goodwill, exam outcomes,
                career opportunities or business interruption, even if advised
                of the possibility of such damages.
              </p>

              <h2 id="indemnity">18. Indemnity</h2>
              <p>
                You agree to indemnify, defend and hold harmless SHADOWXLAB and
                its affiliates from and against any claims, damages,
                liabilities, costs and expenses (including reasonable legal
                fees) arising out of or related to (i) your breach of these
                Terms, (ii) your misuse of any technique, tool or Content
                outside the simulated environment, or (iii) your violation of
                any law or third-party right.
              </p>

              <h2 id="termination">19. Suspension &amp; Termination</h2>
              <p>
                We may suspend, restrict or terminate your access to any
                Program or the Platform at any time for breach of these Terms,
                non-payment, suspected fraud, abuse of resources, security
                incidents, or where required by law or regulator. Termination
                for cause does not entitle you to any refund.
              </p>
              <p>
                Sections relating to Intellectual Property, Acceptable Use,
                Disclaimers, Limitation of Liability, Indemnity, Governing Law
                and any clause that by its nature should survive will survive
                termination.
              </p>

              <h2 id="changes">20. Changes to These Terms</h2>
              <p>
                We may update these Terms from time to time. The updated
                version will be posted on the Platform with a revised effective
                date. Material changes will be notified to active Learners by
                email or in-product notice. Continued use of the Platform after
                the revised effective date constitutes acceptance of the
                updated Terms.
              </p>

              <h2 id="law">21. Governing Law &amp; Disputes</h2>
              <p>
                These Terms shall be governed by and construed in accordance
                with the laws of India, without regard to conflict-of-laws
                principles. The parties shall first attempt to resolve any
                dispute through good-faith negotiation. Unresolved disputes
                shall be referred to binding arbitration seated in
                <strong> Bengaluru, Karnataka</strong>, conducted in English by
                a sole arbitrator under the Arbitration and Conciliation Act,
                1996, or to the exclusive jurisdiction of the competent courts
                at Bengaluru, at our election.
              </p>

              <h2 id="contact">22. Contact</h2>
              <p>
                For any questions, refund requests, data-rights requests,
                abuse reports, or notices under these Terms, contact us at:
              </p>
              <p className="not-prose flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:join@shadowxlab.com" className="text-primary hover:underline">
                  join@shadowxlab.com
                </a>
              </p>
              <p className="text-xs text-muted-foreground/70 mt-8">
                © {new Date().getFullYear()} SHADOWXLAB® Centre for Cybersecurity
                Excellence. All rights reserved. SHADOWXLAB®, AstraNova™,
                CyberOPS™ and Enterprise OPS™ are trademarks of SHADOWXLAB.
              </p>
              <div className="mt-6">
                <Link
                  to="/register"
                  className="text-sm text-primary hover:underline"
                >
                  ← Back to Registration
                </Link>
              </div>
            </article>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Terms;
