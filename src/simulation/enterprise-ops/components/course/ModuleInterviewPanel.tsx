// Per-module interview simulator embedded in SOC course viewer
// Scopes interview questions to the active course module's concepts and domain

import React, { useState, useCallback, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useEOPSInterviewQuestions } from '@eops/hooks/useEOPSInterviewQuestions';
import { InterviewStageId } from '@/interview-ecology/data/stageInterviewBank';
import { ExperienceLevel, EXPERIENCE_LEVELS } from '@eops/types/interviewTypes';
import { Module } from '@eops/data/itsmCourseData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
  MessageSquare, ChevronRight, CheckCircle, XCircle,
  GraduationCap, Target, Zap, ArrowRight, RotateCcw,
  BookOpen, AlertTriangle, Trophy, Lock,
} from 'lucide-react';

const STAGE_ORDER: InterviewStageId[] = ['initial_panel', 'team_leader', 'manager', 'ciso', 'hr'];
const STAGE_LABELS: Record<InterviewStageId, string> = {
  initial_panel: 'Panel', team_leader: 'Team Lead', manager: 'Manager', ciso: 'CISO', hr: 'HR',
};
const PASS_THRESHOLD = 70;

// Maps module number → interview question domains for filtering
const MODULE_DOMAINS: Record<number, string[]> = {
  // SOC Ops (1-10)
  1: ['soc', 'soc_architecture', 'tiered_model'],
  2: ['siem', 'log_management', 'event_correlation'],
  3: ['edr', 'endpoint_security', 'malware_detection'],
  4: ['soar', 'automation', 'playbooks', 'orchestration'],
  5: ['threat_detection', 'ioc', 'threat_intelligence'],
  6: ['incident_response', 'containment', 'eradication'],
  7: ['siem', 'log_analysis', 'use_cases', 'detection_rules'],
  8: ['network_security', 'ndr', 'packet_analysis', 'ids_ips'],
  9: ['vulnerability_management', 'scanning', 'patching', 'risk_scoring'],
  10: ['soc_metrics', 'kpi', 'mttd', 'mttr', 'reporting'],
  // Blockchain (module numbers from blockchainCourseData)
  601: ['blockchain', 'cryptography', 'consensus', 'merkle_trees'],
  602: ['blockchain', 'wallet_security', 'key_management', 'ecdsa'],
  603: ['blockchain', 'bitcoin', 'utxo', 'lightning_network'],
  604: ['blockchain', 'ethereum', 'evm', 'smart_contracts'],
  605: ['blockchain', 'solidity', 'reentrancy', 'access_control'],
  606: ['blockchain', 'smart_contract_audit', 'overflow', 'oracle_manipulation'],
  607: ['blockchain', 'static_analysis', 'fuzzing', 'formal_verification'],
  608: ['blockchain', 'token_standards', 'erc20', 'nft_security'],
  609: ['blockchain', 'defi', 'amm', 'flash_loans', 'lending'],
  610: ['blockchain', 'flash_loan_attacks', 'mev', 'sandwich_attacks'],
  611: ['blockchain', 'chain_analysis', 'forensics', 'transaction_tracing'],
  612: ['blockchain', 'defi_incident', 'exploit_reconstruction', 'fund_tracing'],
  613: ['blockchain', 'cross_chain', 'bridges', 'l2_security'],
  614: ['blockchain', 'web3_threats', 'phishing', 'rug_pulls'],
  615: ['blockchain', 'on_chain_monitoring', 'alerting', 'anomaly_detection'],
  616: ['blockchain', 'blockchain_ir', 'containment', 'recovery'],
  617: ['blockchain', 'aml', 'compliance', 'travel_rule'],
  618: ['blockchain', 'governance', 'risk_framework', 'maturity_model'],
  // VAPT (module numbers from vaptCourseData)
  701: ['vapt', 'methodology', 'ptes', 'legal_framework'],
  702: ['vapt', 'reconnaissance', 'osint', 'attack_surface'],
  703: ['vapt', 'nmap', 'port_scanning', 'service_detection'],
  704: ['vapt', 'vulnerability_scanning', 'nessus', 'qualys', 'cvss'],
  705: ['vapt', 'enumeration', 'smb', 'snmp', 'ldap'],
  706: ['vapt', 'web_app_testing', 'burp_suite', 'owasp', 'sql_injection'],
  707: ['vapt', 'metasploit', 'exploitation', 'post_exploitation'],
  708: ['vapt', 'privilege_escalation', 'kernel_exploits', 'ad_attacks'],
  709: ['vapt', 'social_engineering', 'wireless', 'cloud_testing'],
  710: ['vapt', 'reporting', 'remediation', 'program_management'],
};

type StageResult = {
  score: number; total: number; pct: number; passed: boolean;
  answers: Record<string, { selected: string; correct: boolean }>;
};

interface ModuleInterviewPanelProps {
  module: Module;
}

export function ModuleInterviewPanel({ module }: ModuleInterviewPanelProps) {
  const [level, setLevel] = useState<ExperienceLevel>('junior');
  const domains = MODULE_DOMAINS[module.number] || ['soc'];
  
  const ctx = useEOPSInterviewQuestions(level, domains, `SOC Module ${module.number}: ${module.title}`);

  const [view, setView] = useState<'select' | 'stage' | 'results'>('select');
  const [activeStage, setActiveStage] = useState<InterviewStageId | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, { selected: string; correct: boolean }>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [stageResults, setStageResults] = useState<Record<string, StageResult>>({});

  const startStage = useCallback((stage: InterviewStageId) => {
    setActiveStage(stage);
    setCurrentQIndex(0);
    setAnswers({});
    setSelectedOption(null);
    setShowExplanation(false);
    setView('stage');
  }, []);

  const stageQuestions = activeStage ? (ctx.questionsByStage[activeStage] || []) : [];
  const currentQ = stageQuestions[currentQIndex];

  const submitAnswer = () => {
    if (!selectedOption || !currentQ) return;
    const isCorrect = currentQ.options.find(o => o.id === selectedOption)?.isCorrect ?? false;
    setAnswers(prev => ({ ...prev, [currentQ.id]: { selected: selectedOption, correct: isCorrect } }));
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    setShowExplanation(false);
    setSelectedOption(null);
    if (currentQIndex + 1 < stageQuestions.length) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      const correctCount = Object.values(answers).filter(a => a.correct).length;
      const totalCount = Object.keys(answers).length;
      const pct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
      const result: StageResult = {
        score: correctCount, total: totalCount, pct,
        passed: pct >= PASS_THRESHOLD,
        answers: { ...answers },
      };
      setStageResults(prev => ({ ...prev, [activeStage!]: result }));
      setView('results');
    }
  };

  const completedStages = Object.keys(stageResults).length;
  const passedStages = Object.values(stageResults).filter(r => r.passed).length;

  // ── Stage Selector View ──
  if (view === 'select') {
    return (
      <div className="space-y-4 animate-fade-in">
        {/* Module Context Header */}
        <div className="p-3 rounded-lg border border-primary/20 bg-primary/5">
          <div className="flex items-center gap-2 mb-1">
            <MessageSquare className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold">Module {module.number} Interview Simulator</span>
            <Badge variant="outline" className="text-[8px] ml-auto">5 Stages</Badge>
          </div>
          <p className="text-[10px] text-muted-foreground">
            {module.title} — Questions scoped to this module's concepts: {domains.join(', ')}
          </p>
        </div>

        {/* Level Selector (compact) */}
        <div className="flex items-center gap-2 flex-wrap">
          <GraduationCap className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-[10px] text-muted-foreground font-medium">Level:</span>
          {EXPERIENCE_LEVELS.map(l => (
            <button
              key={l.id}
              onClick={() => { setLevel(l.id); setStageResults({}); }}
              className={cn(
                "text-[10px] px-2 py-1 rounded-full border transition-all",
                level === l.id
                  ? "border-primary bg-primary/10 text-primary font-semibold"
                  : "border-border/40 text-muted-foreground hover:border-primary/40"
              )}
              title={l.description}
            >
              {l.shortLabel}
            </button>
          ))}
        </div>

        {/* Progress Summary */}
        {completedStages > 0 && (
          <div className="flex items-center gap-3">
            <Progress value={(completedStages / 5) * 100} className="flex-1 h-1.5" />
            <span className="text-[10px] text-muted-foreground">
              {passedStages}/{completedStages} passed
            </span>
            <Button variant="ghost" size="sm" className="h-6 text-[10px]" onClick={() => setStageResults({})}>
              <RotateCcw className="w-3 h-3 mr-1" /> Reset
            </Button>
          </div>
        )}

        {/* 5 Stage Cards */}
        <div className="space-y-2">
          {STAGE_ORDER.map((stage, i) => {
            const questions = ctx.questionsByStage[stage] || [];
            const result = stageResults[stage];
            const prevStage = i > 0 ? STAGE_ORDER[i - 1] : null;
            const prevPassed = !prevStage || stageResults[prevStage]?.passed;
            const isLocked = i > 0 && !prevPassed;

            return (
              <button
                key={stage}
                onClick={() => !isLocked && questions.length > 0 && startStage(stage)}
                disabled={isLocked || questions.length === 0}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-lg border transition-all text-left",
                  result?.passed && "border-success/40 bg-success/5",
                  result && !result.passed && "border-destructive/40 bg-destructive/5",
                  !result && !isLocked && "border-border/40 hover:border-primary/40 hover:bg-card/80",
                  isLocked && "opacity-40 cursor-not-allowed"
                )}
              >
                <div className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0",
                  result?.passed ? "bg-success/20 text-success" :
                  result ? "bg-destructive/20 text-destructive" :
                  "bg-muted text-muted-foreground"
                )}>
                  {result?.passed ? <CheckCircle className="w-4 h-4" /> :
                   result ? <XCircle className="w-4 h-4" /> :
                   isLocked ? <Lock className="w-3.5 h-3.5" /> :
                   <span>{i + 1}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium">{STAGE_LABELS[stage]}</span>
                    <Badge variant="outline" className="text-[8px] h-4 px-1">
                      {questions.length} Qs
                    </Badge>
                    {result && (
                      <Badge variant={result.passed ? 'default' : 'destructive'} className="text-[8px] h-4 px-1.5">
                        {result.pct}%
                      </Badge>
                    )}
                  </div>
                </div>
                {!isLocked && questions.length > 0 && (
                  <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {ctx.totalQuestions === 0 && (
          <div className="p-4 rounded-lg border border-warning/30 bg-warning/5 text-center">
            <AlertTriangle className="w-5 h-5 text-warning mx-auto mb-2" />
            <p className="text-xs text-muted-foreground">
              No interview questions available. Navigate to ITSM/GRC/SOC modules to generate operational data.
            </p>
          </div>
        )}
      </div>
    );
  }

  // ── Question View ──
  if (view === 'stage' && currentQ) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="h-7 text-[10px]" onClick={() => setView('select')}>
              ← Back
            </Button>
            <Badge variant="outline" className="text-[10px]">
              {STAGE_LABELS[activeStage!]} · Q{currentQIndex + 1}/{stageQuestions.length}
            </Badge>
            <Badge variant="outline" className="text-[8px]">Module {module.number}</Badge>
          </div>
          <Progress value={((currentQIndex + 1) / stageQuestions.length) * 100} className="w-24 h-1.5" />
        </div>

        {/* Question */}
        <Card>
          <CardContent className="pt-4 space-y-3">
            <p className="text-sm font-medium leading-relaxed">{currentQ.question}</p>

            <div className="space-y-2">
              {currentQ.options.map((opt) => {
                const isSelected = selectedOption === opt.id;
                const showCorrect = showExplanation && opt.isCorrect;
                const showWrong = showExplanation && isSelected && !opt.isCorrect;

                return (
                  <button
                    key={opt.id}
                    onClick={() => !showExplanation && setSelectedOption(opt.id)}
                    disabled={showExplanation}
                    className={cn(
                      "w-full text-left p-3 rounded-lg border text-xs transition-all",
                      showCorrect && "border-success bg-success/10",
                      showWrong && "border-destructive bg-destructive/10",
                      !showExplanation && isSelected && "border-primary bg-primary/5",
                      !showExplanation && !isSelected && "border-border hover:bg-muted/30",
                      showExplanation && !showCorrect && !showWrong && "opacity-50"
                    )}
                  >
                    <span className="font-mono mr-2 text-muted-foreground">{opt.id.toUpperCase()}.</span>
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <div className="p-3 bg-muted/30 rounded-lg text-xs space-y-2">
                <p><span className="font-semibold text-foreground">Why It Matters:</span> {currentQ.whyItMatters}</p>
                {currentQ.interviewerTip && (
                  <p className="text-primary"><span className="font-semibold">🎯 Interview Tip:</span> {currentQ.interviewerTip}</p>
                )}
              </div>
            )}

            <div className="flex justify-end gap-2">
              {!showExplanation && (
                <Button size="sm" disabled={!selectedOption} onClick={submitAnswer}>
                  Submit <Zap className="w-3 h-3 ml-1" />
                </Button>
              )}
              {showExplanation && (
                <Button size="sm" onClick={nextQuestion}>
                  {currentQIndex + 1 < stageQuestions.length ? 'Next' : 'Finish'}
                  <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  // ── Results View ──
  if (view === 'results' && activeStage && stageResults[activeStage]) {
    const result = stageResults[activeStage];
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
        <Card className={cn(
          "border-2",
          result.passed ? "border-success/40" : "border-destructive/40"
        )}>
          <CardContent className="pt-6 text-center space-y-3">
            {result.passed ? (
              <Trophy className="w-10 h-10 text-success mx-auto" />
            ) : (
              <AlertTriangle className="w-10 h-10 text-destructive mx-auto" />
            )}
            <h3 className="text-lg font-semibold">
              {STAGE_LABELS[activeStage]} — {result.passed ? 'Passed!' : 'Needs Improvement'}
            </h3>
            <div className="text-3xl font-bold">{result.pct}%</div>
            <p className="text-xs text-muted-foreground">
              {result.score}/{result.total} correct · Module {module.number}: {module.title}
            </p>
            <p className="text-xs text-muted-foreground">
              {result.passed
                ? 'Great work! You can advance to the next interview stage.'
                : `Score ${PASS_THRESHOLD}% or higher to unlock the next stage. Review module concepts and retry.`
              }
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setView('select')}>
                <BookOpen className="w-3 h-3 mr-1" /> All Stages
              </Button>
              <Button variant="outline" size="sm" onClick={() => startStage(activeStage)}>
                <RotateCcw className="w-3 h-3 mr-1" /> Retry
              </Button>
              {result.passed && (() => {
                const idx = STAGE_ORDER.indexOf(activeStage);
                const next = idx < STAGE_ORDER.length - 1 ? STAGE_ORDER[idx + 1] : null;
                if (!next || (ctx.questionsByStage[next]?.length || 0) === 0) return null;
                return (
                  <Button size="sm" onClick={() => startStage(next)}>
                    Next: {STAGE_LABELS[next]} <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                );
              })()}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return null;
}
