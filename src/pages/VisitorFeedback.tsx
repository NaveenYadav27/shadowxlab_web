// Visitor Feedback Page - Lead qualification form
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { ClipboardList, Send, Target, Briefcase, MessageSquare, Flame } from "lucide-react";
import shadowxLabLogo from "@/assets/shadowxlab-logo.png";

const VisitorFeedback = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [primaryGoal, setPrimaryGoal] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("");
  const [biggestChallenge, setBiggestChallenge] = useState("");
  const [commitmentLevel, setCommitmentLevel] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/signin");
    }
  }, [user, loading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!primaryGoal || !experienceLevel || !commitmentLevel) {
      toast({
        title: "Missing Fields",
        description: "Please answer all required questions.",
        variant: "destructive",
      });
      return;
    }

    if (biggestChallenge.trim().length < 20) {
      toast({
        title: "More Detail Needed",
        description: "Please describe your biggest challenge in at least 20 characters.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await supabase.functions.invoke("submit-visitor-feedback", {
        body: {
          primary_goal: primaryGoal,
          experience_level: experienceLevel,
          biggest_challenge: biggestChallenge.trim(),
          commitment_level: commitmentLevel,
        },
      });

      if (response.error || response.data?.error) {
        toast({
          title: "Submission Failed",
          description: response.data?.error || response.error?.message || "Please try again.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Feedback Submitted!",
          description: "You can now access the demo.",
        });
        navigate("/demo");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred.",
        variant: "destructive",
      });
    }

    setIsSubmitting(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-primary">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden gradient-hero py-12">
      <CyberGrid className="absolute inset-0" animated />
      <GlowOrb className="-top-32 -left-32" size="lg" />
      <GlowOrb className="bottom-0 right-0" size="lg" />

      <div className="relative z-10 w-full max-w-2xl px-6">
        <div className="bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <img
              src={shadowxLabLogo}
              alt="SHADOWXLAB"
              className="w-16 h-16 mx-auto mb-4 object-contain"
            />
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary/20 flex items-center justify-center">
              <ClipboardList className="w-6 h-6 text-primary" />
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground mb-2">
              Tell Us About Yourself
            </h1>
            <p className="text-muted-foreground text-sm">
              Help us personalize your learning experience
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Primary Goal */}
            <div className="space-y-4">
              <Label className="flex items-center gap-2 text-base font-medium">
                <Target className="w-4 h-4 text-primary" />
                What is your primary goal?
              </Label>
              <RadioGroup value={primaryGoal} onValueChange={setPrimaryGoal} className="grid grid-cols-2 gap-3">
                {[
                  { value: "job_ready", label: "Job-Ready Skills" },
                  { value: "certification", label: "Certification Prep" },
                  { value: "career_switch", label: "Career Switch" },
                  { value: "upskilling", label: "Upskilling" },
                ].map((option) => (
                  <div key={option.value}>
                    <RadioGroupItem
                      value={option.value}
                      id={option.value}
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={option.value}
                      className="flex items-center justify-center px-4 py-3 rounded-lg border border-border bg-background/50 cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 hover:border-primary/50"
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Experience Level */}
            <div className="space-y-4">
              <Label className="flex items-center gap-2 text-base font-medium">
                <Briefcase className="w-4 h-4 text-primary" />
                Your experience level?
              </Label>
              <RadioGroup value={experienceLevel} onValueChange={setExperienceLevel} className="grid grid-cols-2 gap-3">
                {[
                  { value: "student", label: "Student" },
                  { value: "fresher", label: "Fresher / Entry-level" },
                  { value: "professional", label: "Working Professional" },
                  { value: "lead_manager", label: "Lead / Manager" },
                ].map((option) => (
                  <div key={option.value}>
                    <RadioGroupItem
                      value={option.value}
                      id={`exp-${option.value}`}
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={`exp-${option.value}`}
                      className="flex items-center justify-center px-4 py-3 rounded-lg border border-border bg-background/50 cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 hover:border-primary/50"
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {/* Biggest Challenge */}
            <div className="space-y-3">
              <Label className="flex items-center gap-2 text-base font-medium">
                <MessageSquare className="w-4 h-4 text-primary" />
                What's your biggest challenge in cybersecurity learning?
              </Label>
              <Textarea
                value={biggestChallenge}
                onChange={(e) => setBiggestChallenge(e.target.value)}
                placeholder="Describe your challenges, goals, or what you hope to achieve... (minimum 20 characters)"
                className="min-h-[100px] bg-background/50"
                required
              />
              <p className="text-xs text-muted-foreground">
                {biggestChallenge.length}/20 characters minimum
              </p>
            </div>

            {/* Commitment Level */}
            <div className="space-y-4">
              <Label className="flex items-center gap-2 text-base font-medium">
                <Flame className="w-4 h-4 text-primary" />
                Your commitment level?
              </Label>
              <RadioGroup value={commitmentLevel} onValueChange={setCommitmentLevel} className="space-y-3">
                {[
                  { value: "exploring", label: "Just Exploring", desc: "Curious about cybersecurity" },
                  { value: "serious", label: "Serious Learner", desc: "Committed to learning" },
                  { value: "actively_preparing", label: "Actively Preparing", desc: "Ready for role change" },
                ].map((option) => (
                  <div key={option.value}>
                    <RadioGroupItem
                      value={option.value}
                      id={`commit-${option.value}`}
                      className="peer sr-only"
                    />
                    <Label
                      htmlFor={`commit-${option.value}`}
                      className="flex flex-col px-4 py-3 rounded-lg border border-border bg-background/50 cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 hover:border-primary/50"
                    >
                      <span className="font-medium">{option.label}</span>
                      <span className="text-xs text-muted-foreground">{option.desc}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 glow-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                "Submitting..."
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Submit & Access Demo
                </>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default VisitorFeedback;
