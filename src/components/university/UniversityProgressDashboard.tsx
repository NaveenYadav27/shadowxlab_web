// University Progress Dashboard — shows concepts, labs, quizzes, time spent
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import { BookOpen, FlaskConical, Brain, Clock, TrendingUp } from "lucide-react";

interface Props {
  userId: string;
}

export function UniversityProgressDashboard({ userId }: Props) {
  const [stats, setStats] = useState({
    conceptsCompleted: 0,
    labsCompleted: 0,
    quizzesTaken: 0,
    avgQuizScore: 0,
    totalTimeMinutes: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      // Fetch telemetry events
      const { data: telemetry } = await supabase
        .from("research_telemetry")
        .select("event_type, time_spent_seconds, metadata")
        .eq("user_id", userId)
        .eq("course_code", "university");

      // Fetch quiz attempts
      const { data: quizzes } = await supabase
        .from("quiz_attempts" as any)
        .select("score, time_spent_seconds")
        .eq("user_id", userId);

      if (telemetry) {
        const concepts = telemetry.filter(e => e.event_type === "concept_completed").length;
        const labs = telemetry.filter(e => e.event_type === "lab_completed").length;
        const totalSeconds = telemetry.reduce((acc, e) => acc + (e.time_spent_seconds || 0), 0);

        const quizList = (quizzes as any[]) || [];
        const avgScore = quizList.length > 0
          ? Math.round(quizList.reduce((a, q) => a + (q.score || 0), 0) / quizList.length)
          : 0;

        setStats({
          conceptsCompleted: concepts,
          labsCompleted: labs,
          quizzesTaken: quizList.length,
          avgQuizScore: avgScore,
          totalTimeMinutes: Math.round(totalSeconds / 60),
        });
      }
    };

    fetchStats();
  }, [userId]);

  const items = [
    { icon: BookOpen, label: "Concepts Completed", value: `${stats.conceptsCompleted}/72`, color: "text-primary", pct: (stats.conceptsCompleted / 72) * 100 },
    { icon: FlaskConical, label: "Labs Completed", value: String(stats.labsCompleted), color: "text-emerald-400", pct: Math.min((stats.labsCompleted / 72) * 100, 100) },
    { icon: Brain, label: "Quizzes Taken", value: String(stats.quizzesTaken), color: "text-violet-400", pct: Math.min((stats.quizzesTaken / 72) * 100, 100) },
    { icon: TrendingUp, label: "Avg Quiz Score", value: `${stats.avgQuizScore}%`, color: "text-amber-400", pct: stats.avgQuizScore },
    { icon: Clock, label: "Time Spent", value: `${stats.totalTimeMinutes} min`, color: "text-sky-400", pct: Math.min((stats.totalTimeMinutes / (72 * 15)) * 100, 100) },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
      {items.map((item, i) => (
        <Card key={i} className="border-border/50">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 mb-2">
              <item.icon className={`w-4 h-4 ${item.color}`} />
              <span className="text-[10px] text-muted-foreground">{item.label}</span>
            </div>
            <p className="text-lg font-bold mb-1">{item.value}</p>
            <Progress value={item.pct} className="h-1" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
