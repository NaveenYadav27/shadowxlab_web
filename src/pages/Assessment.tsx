import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { Button } from "@/components/ui/button";
import { 
  Award, Target, Clock, CheckCircle2, AlertTriangle,
  FileText, Users, TrendingUp, ChevronRight, Brain,
  MessageSquare, ClipboardCheck, Briefcase
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";

const assessmentTypes = [
  {
    id: "scenario",
    title: "Scenario Assessment",
    description: "Apply your skills to realistic security scenarios with time pressure and decision points.",
    icon: Target,
    duration: "45-60 min",
    skills: ["Alert Triage", "Log Analysis", "Decision Making"],
    difficulty: "Progressive"
  },
  {
    id: "practical",
    title: "Practical Lab Exam",
    description: "Hands-on evaluation using the cyber range simulation environment.",
    icon: ClipboardCheck,
    duration: "90 min",
    skills: ["SIEM Navigation", "Incident Response", "Documentation"],
    difficulty: "Intermediate"
  },
  {
    id: "communication",
    title: "Communication Assessment",
    description: "Demonstrate your ability to document findings and communicate with stakeholders.",
    icon: MessageSquare,
    duration: "30 min",
    skills: ["Technical Writing", "Escalation", "Reporting"],
    difficulty: "Foundational"
  },
  {
    id: "interview",
    title: "Interview Simulation",
    description: "Practice answering common SOC L1 interview questions with AI feedback.",
    icon: Users,
    duration: "45 min",
    skills: ["Technical Knowledge", "Problem Solving", "Behavioral"],
    difficulty: "Advanced"
  }
];

const evaluationCriteria = [
  {
    icon: Brain,
    title: "Interpretation",
    description: "Accurately analyze logs, alerts, and security data"
  },
  {
    icon: Target,
    title: "Decision Making",
    description: "Make appropriate triage and escalation decisions"
  },
  {
    icon: FileText,
    title: "Documentation",
    description: "Create clear, complete, and accurate records"
  },
  {
    icon: MessageSquare,
    title: "Communication",
    description: "Effectively convey findings to technical and non-technical audiences"
  },
  {
    icon: ClipboardCheck,
    title: "Compliance Awareness",
    description: "Understand regulatory requirements and evidence handling"
  }
];

const Assessment = () => {
  const [selectedAssessment, setSelectedAssessment] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero */}
        <section className="relative py-16 overflow-hidden">
          <CyberGrid className="absolute inset-0" />
          <GlowOrb className="top-0 right-1/4" size="lg" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8">
                <Award className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary font-medium">Skills Validation</span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Assessment <span className="text-primary">Framework</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Comprehensive evaluation designed to measure real SOC analyst capabilities.
                No multiple-choice shortcuts—demonstrate actual skills through scenarios and practice.
              </p>

              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Target className="w-4 h-4 text-primary" />
                  <span>5 Evaluation Criteria</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4 text-primary" />
                  <span>Time-Pressured Scenarios</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  <span>Practical Demonstrations</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Assessment Types */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
              Assessment <span className="text-primary">Types</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {assessmentTypes.map((assessment) => (
                <div
                  key={assessment.id}
                  onClick={() => setSelectedAssessment(assessment.id)}
                  className={cn(
                    "p-6 rounded-xl border cursor-pointer transition-all",
                    selectedAssessment === assessment.id
                      ? "bg-primary/5 border-primary/50"
                      : "bg-card/50 border-border/50 hover:border-primary/30"
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div className={cn(
                      "p-3 rounded-lg",
                      selectedAssessment === assessment.id
                        ? "bg-primary/20"
                        : "bg-secondary/50"
                    )}>
                      <assessment.icon className={cn(
                        "w-6 h-6",
                        selectedAssessment === assessment.id
                          ? "text-primary"
                          : "text-muted-foreground"
                      )} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-semibold mb-2">{assessment.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{assessment.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {assessment.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-1 rounded text-xs bg-secondary/50 text-secondary-foreground"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>{assessment.duration}</span>
                        </div>
                        <span className={cn(
                          "px-2 py-1 rounded text-xs font-medium",
                          assessment.difficulty === "Advanced" 
                            ? "bg-destructive/20 text-destructive"
                            : assessment.difficulty === "Intermediate"
                            ? "bg-warning/20 text-warning"
                            : "bg-success/20 text-success"
                        )}>
                          {assessment.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {selectedAssessment && (
              <div className="text-center mt-8">
                <Button size="lg" className="bg-primary text-primary-foreground">
                  Start {assessmentTypes.find(a => a.id === selectedAssessment)?.title}
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Evaluation Criteria */}
        <section className="py-16 bg-card/30">
          <div className="container mx-auto px-4">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-center mb-4">
              Evaluation <span className="text-primary">Criteria</span>
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
              Every assessment evaluates five core competencies essential for SOC L1 analyst success.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-6xl mx-auto">
              {evaluationCriteria.map((criteria, index) => (
                <div
                  key={criteria.title}
                  className="p-5 rounded-xl bg-background border border-border/50 text-center hover:border-primary/30 transition-all"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <criteria.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold mb-2">{criteria.title}</h3>
                  <p className="text-xs text-muted-foreground">{criteria.description}</p>
                </div>
              ))}
            </div>

            {/* No MCQ Notice */}
            <div className="mt-12 max-w-2xl mx-auto p-6 rounded-xl bg-destructive/10 border border-destructive/30">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-semibold mb-2 text-destructive">No MCQ-Only Exams</h4>
                  <p className="text-sm text-muted-foreground">
                    SHADOWXLAB assessments require demonstration of actual skills. Multiple-choice 
                    questions may support learning but never replace hands-on practical evaluation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interview Prep */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 mb-4">
                    <Briefcase className="w-4 h-4 text-primary" />
                    <span className="text-sm text-primary font-medium">Career Ready</span>
                  </div>
                  <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
                    Interview <span className="text-primary">Preparation</span>
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Practice with realistic interview scenarios, get AI-powered feedback, 
                    and build confidence for your SOC L1 job interviews.
                  </p>

                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-success" />
                      <span>Technical scenario questions</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-success" />
                      <span>Behavioral interview practice</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-success" />
                      <span>First 90 days planning</span>
                    </li>
                    <li className="flex items-center gap-3 text-sm">
                      <CheckCircle2 className="w-5 h-5 text-success" />
                      <span>AI-powered feedback</span>
                    </li>
                  </ul>

                  <Link to="/modules/19">
                    <Button className="bg-primary text-primary-foreground">
                      Start Interview Prep
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </div>

                <div className="p-6 rounded-xl bg-card border border-border/50">
                  <h4 className="font-display font-semibold mb-4">Sample Interview Topics</h4>
                  <div className="space-y-3">
                    {[
                      "Walk me through how you'd triage an alert",
                      "What's the difference between a vulnerability and a threat?",
                      "How do you handle a false positive vs true positive?",
                      "Describe your experience with SIEM tools",
                      "How would you prioritize multiple high-severity alerts?"
                    ].map((topic, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                        <span className="text-primary font-mono text-sm">{String(index + 1).padStart(2, '0')}</span>
                        <span className="text-sm text-muted-foreground">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 relative">
          <CyberGrid className="absolute inset-0 opacity-50" />
          <div className="container mx-auto px-4 relative z-10 text-center">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Ready to <span className="text-primary">Prove Your Skills</span>?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Complete the curriculum and demonstrate your readiness for a SOC L1 analyst role.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/curriculum">
                <Button variant="outline" size="lg" className="border-primary/30">
                  View Curriculum
                </Button>
              </Link>
              <Link to="/modules/1">
                <Button size="lg" className="bg-primary text-primary-foreground glow-primary">
                  Start Learning
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Assessment;
