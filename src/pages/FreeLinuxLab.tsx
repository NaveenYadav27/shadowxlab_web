// SHADOWXLAB — Free Lab: Investigating Suspicious Login Activity on a Linux System
// Full Cisco NetAcad-style lab manual with interactive sections
import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import {
  Clock, BookOpen, Monitor, Shield, ChevronRight, ChevronDown,
  Terminal, AlertTriangle, CheckCircle2, FileText, Search,
  Users, Eye, Wrench, ClipboardCheck, GraduationCap, Play,
  Copy, Check
} from "lucide-react";

// ─── Section Data ────────────────────────────────────────────
const SECTIONS = [
  { id: "overview", num: "01", title: "Lab Overview", icon: FileText, color: "text-emerald-400" },
  { id: "setup", num: "02", title: "VirtualBox Setup", icon: Monitor, color: "text-cyan-400" },
  { id: "tools", num: "03", title: "Tools Used", icon: Wrench, color: "text-amber-400" },
  { id: "tasks", num: "04", title: "Hands-On Tasks", icon: Terminal, color: "text-green-400" },
  { id: "scenario", num: "05", title: "Investigation Scenario", icon: Search, color: "text-blue-400" },
  { id: "evidence", num: "06", title: "Evidence Collection", icon: Eye, color: "text-purple-400" },
  { id: "troubleshooting", num: "07", title: "Troubleshooting", icon: AlertTriangle, color: "text-orange-400" },
  { id: "checklist", num: "08", title: "Validation Checklist", icon: ClipboardCheck, color: "text-pink-400" },
  { id: "learned", num: "09", title: "What You Learned", icon: GraduationCap, color: "text-red-400" },
];

const TIMELINE = [
  { time: "0-10 min", label: "Setup", color: "bg-emerald-500" },
  { time: "10-25 min", label: "Log Investigation", color: "bg-cyan-500" },
  { time: "25-40 min", label: "User Analysis", color: "bg-amber-500" },
  { time: "40-55 min", label: "Evidence Collection", color: "bg-blue-500" },
  { time: "55-60 min", label: "Review", color: "bg-pink-500" },
];

// ─── Command Block ───────────────────────────────────────────
const CommandBlock = ({ command, output, note }: { command: string; output?: string[]; note?: string }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="rounded-lg border border-border/50 bg-background/80 overflow-hidden my-3">
      <div className="flex items-center justify-between px-4 py-2 bg-secondary/40 border-b border-border/30">
        <span className="text-xs text-muted-foreground font-mono">COMMAND</span>
        <button onClick={handleCopy} className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1">
          {copied ? <Check className="w-3 h-3 text-success" /> : <Copy className="w-3 h-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="px-4 py-3 font-mono text-sm text-emerald-400">$ {command}</div>
      {output && (
        <div className="px-4 py-3 border-t border-border/30 font-mono text-xs text-muted-foreground space-y-0.5">
          {output.map((line, i) => <div key={i}>{line}</div>)}
        </div>
      )}
      {note && (
        <div className="px-4 py-2 border-t border-border/30 text-xs text-primary bg-primary/5">
          💡 {note}
        </div>
      )}
    </div>
  );
};

// ─── Screenshot Checkpoint ───────────────────────────────────
const ScreenshotCheckpoint = ({ label }: { label: string }) => (
  <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-dashed border-amber-500/40 bg-amber-500/5 text-xs text-amber-400 my-2">
    <Monitor className="w-3 h-3 flex-shrink-0" />
    📸 SCREENSHOT CHECKPOINT: {label}
  </div>
);

// ─── Section Content ─────────────────────────────────────────
const SectionContent = ({ id }: { id: string }) => {
  switch (id) {
    case "overview":
      return (
        <div className="space-y-3 text-sm">
          <div className="p-4 rounded-lg border border-primary/20 bg-primary/5">
            <h4 className="font-semibold text-foreground mb-1">Objective</h4>
            <p className="text-muted-foreground text-xs">Investigate pre-seeded suspicious SSH activity on a Linux VM. Identify brute-force attempts, unauthorized accounts, and persistence mechanisms. Export evidence.</p>
          </div>
          <div className="p-3 rounded-lg border border-amber-500/20 bg-amber-500/5 text-xs text-amber-300">
            ⚠️ All suspicious activity is <strong>simulated via logs</strong>. No real attacks. Investigation only.
          </div>
        </div>
      );

    case "setup":
      return (
        <div className="space-y-3 text-sm">
          <div className="text-xs text-muted-foreground space-y-2">
            <p>1. Open VirtualBox → Start Cisco Cybersecurity Essentials VM</p>
            <p>2. Network: <code className="text-emerald-400">NAT</code> (Settings → Network → Adapter 1)</p>
            <p>3. Login: <code className="text-emerald-400">analyst / cisco123</code></p>
          </div>
          <CommandBlock 
            command="hostname && whoami && date" 
            output={["PROD-LNX-01", "analyst", "Mon Jan 15 10:00:00 IST 2024"]}
          />
          <ScreenshotCheckpoint label="Terminal showing hostname, username, and date" />
        </div>
      );

    case "tools":
      return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
          {[
            { cmd: "who", desc: "Active sessions" },
            { cmd: "last", desc: "Login history" },
            { cmd: "lastlog", desc: "Last login per user" },
            { cmd: "grep", desc: "Pattern search" },
            { cmd: "cat / less", desc: "Read files" },
            { cmd: "journalctl", desc: "System journal" },
            { cmd: "id", desc: "User privileges" },
            { cmd: "ls -la", desc: "File permissions" },
            { cmd: "useradd", desc: "Account mgmt (demo)" },
          ].map((t) => (
            <div key={t.cmd} className="p-2 rounded-lg border border-border/30 bg-card/50">
              <code className="text-emerald-400 font-bold">{t.cmd}</code>
              <span className="text-muted-foreground ml-2">{t.desc}</span>
            </div>
          ))}
        </div>
      );

    case "tasks":
      return (
        <div className="space-y-5 text-sm">
          {/* Task 1 */}
          <div>
            <h4 className="font-semibold text-foreground flex items-center gap-2 mb-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">1</span>
              Check Active Sessions
            </h4>
            <CommandBlock
              command="who"
              output={[
                "sysadmin   pts/0   2024-01-15 08:32 (10.0.1.10)",
                "appuser    pts/1   2024-01-15 09:15 (10.0.1.25)",
                "analyst    pts/2   2024-01-15 10:00 (10.0.1.30)",
                "root       pts/3   2024-01-15 03:42 (185.220.101.45)  ← SUSPICIOUS"
              ]}
              note="Root from external IP at 03:42. Investigate."
            />
            <ScreenshotCheckpoint label="'who' output with suspicious root session" />
          </div>

          {/* Task 2 */}
          <div>
            <h4 className="font-semibold text-foreground flex items-center gap-2 mb-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">2</span>
              Review Login History
            </h4>
            <CommandBlock
              command="last -n 15"
              output={[
                "root     pts/3   185.220.101.45   Mon Jan 15 03:42   still logged in",
                "root     pts/3   185.220.101.45   Sun Jan 14 02:15 - 04:30  (02:15)",
                "root     pts/3   185.220.101.45   Sat Jan 13 01:50 - 03:22  (01:32)",
                "sysadmin pts/0   10.0.1.10        Fri Jan 12 08:00 - 17:00  (09:00)",
              ]}
              note="Same external IP, 3 consecutive nights. Persistent unauthorized access."
            />
            <ScreenshotCheckpoint label="'last' showing 3-night pattern" />
          </div>

          {/* Task 3 */}
          <div>
            <h4 className="font-semibold text-foreground flex items-center gap-2 mb-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">3</span>
              Check Last Login Per User
            </h4>
            <CommandBlock
              command="lastlog"
              output={[
                "Username    Port     From             Latest",
                "root        pts/3    185.220.101.45   Mon Jan 15 03:42:18",
                "testuser    pts/4    192.168.1.100    Mon Jan 15 04:10:33  ← UNKNOWN",
                "backup      **Never logged in**",
              ]}
              note="'testuser' not in authorized list. Logged in 28 min after root compromise."
            />
            <ScreenshotCheckpoint label="'lastlog' with testuser flagged" />
          </div>

          {/* Task 4 */}
          <div>
            <h4 className="font-semibold text-foreground flex items-center gap-2 mb-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">4</span>
              Find Brute-Force Evidence
            </h4>
            <CommandBlock
              command='grep "Failed password" /var/log/auth.log | grep "185.220.101.45" | wc -l'
              output={["47"]}
              note="47 failed attempts = automated brute-force."
            />
            <CommandBlock
              command='grep "Accepted password" /var/log/auth.log | grep "185.220.101.45"'
              output={["Jan 15 03:42:18 sshd[4521]: Accepted password for root from 185.220.101.45 port 52389 ssh2"]}
              note="Attempt #48 succeeded."
            />
            <ScreenshotCheckpoint label="Failed + successful login grep output" />
          </div>

          {/* Task 5 */}
          <div>
            <h4 className="font-semibold text-foreground flex items-center gap-2 mb-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">5</span>
              Audit Suspicious Account
            </h4>
            <CommandBlock
              command="id testuser"
              output={["uid=1005(testuser) gid=1005(testuser) groups=1005(testuser),27(sudo)"]}
              note="In sudo group = root-level privileges."
            />
            <CommandBlock
              command="ls -la /home/testuser/.ssh/"
              output={[
                "drwx------ 2 testuser testuser 4096 Jan 15 04:12 .",
                "-rw------- 1 testuser testuser  571 Jan 15 04:12 authorized_keys"
              ]}
              note="SSH keys installed. Passwordless backdoor."
            />
            <ScreenshotCheckpoint label="id + SSH keys for testuser" />
          </div>

          {/* Task 6 */}
          <div>
            <h4 className="font-semibold text-foreground flex items-center gap-2 mb-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">6</span>
              Check Attacker Actions
            </h4>
            <CommandBlock
              command='grep "sudo" /var/log/auth.log | grep "testuser"'
              output={[
                "Jan 15 04:15 sudo: testuser : COMMAND=/usr/bin/cat /etc/shadow",
                "Jan 15 04:18 sudo: testuser : COMMAND=/usr/bin/cat /etc/passwd",
                'Jan 15 04:22 sudo: testuser : COMMAND=/usr/bin/find / -name "*.conf"',
              ]}
              note="Password hashes read. All credentials compromised."
            />
            <ScreenshotCheckpoint label="Attacker sudo commands" />
          </div>
          {/* Task 7 */}
          <div>
            <h4 className="font-semibold text-foreground flex items-center gap-2 mb-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">7</span>
              Build Attack Timeline
            </h4>
            <CommandBlock
              command='journalctl --since "2024-01-15 03:00" --until "2024-01-15 05:00" -u sshd --no-pager'
              output={[
                "03:00-03:41 — 47 failed SSH attempts (brute-force)",
                "03:42:18    — Root login from 185.220.101.45",
                "04:08:44    — useradd: testuser created",
                "04:10:33    — testuser login from 192.168.1.100",
                "04:12:01    — SSH key installed",
              ]}
              note="Kill chain: Brute-force → Root → Backdoor → SSH persistence → Credential theft."
            />
            <ScreenshotCheckpoint label="journalctl attack timeline" />
          </div>
        </div>
      );

    case "scenario":
      return (
        <div className="space-y-3 text-sm">
          <div className="p-3 rounded-lg border border-destructive/20 bg-destructive/5 text-xs text-muted-foreground">
            ⚠️ Ticket <strong>INC-2024-LNX-0047</strong> — Unusual network activity on PROD-LNX-01.
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg border border-success/20 bg-success/5">
              <h4 className="text-xs font-bold text-success mb-2">✅ NORMAL</h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <div>sysadmin → 10.0.1.10, 08:00-17:30</div>
                <div>appuser → 10.0.1.25, 09:00-17:00</div>
                <div>backup/mysql → Never logged in</div>
              </div>
            </div>
            <div className="p-3 rounded-lg border border-destructive/20 bg-destructive/5">
              <h4 className="text-xs font-bold text-destructive mb-2">🚨 ABNORMAL</h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <div>root → 185.220.101.45 at 03:42</div>
                <div>47 failed passwords in 42 min</div>
                <div>testuser → unauthorized, sudo, SSH keys</div>
                <div>/etc/shadow accessed</div>
              </div>
            </div>
          </div>
        </div>
      );

    case "evidence":
      return (
        <div className="space-y-2 text-sm">
          <CommandBlock command='grep "185.220.101.45" /var/log/auth.log > /tmp/evidence_attacker_ip.log' />
          <CommandBlock command="id testuser > /tmp/evidence_testuser_privs.txt" />
          <CommandBlock command="cat /home/testuser/.ssh/authorized_keys > /tmp/evidence_ssh_keys.txt" />
          <CommandBlock command='grep "testuser" /var/log/auth.log | grep "sudo" > /tmp/evidence_sudo_activity.log' />
          <CommandBlock command='journalctl --since "2024-01-15 03:00" --until "2024-01-15 05:00" -u sshd --no-pager > /tmp/evidence_timeline.log' />
          <CommandBlock
            command="ls -la /tmp/evidence_*"
            output={[
              "evidence_attacker_ip.log      4521 bytes",
              "evidence_testuser_privs.txt     89 bytes",
              "evidence_ssh_keys.txt          571 bytes",
              "evidence_sudo_activity.log     342 bytes",
              "evidence_timeline.log         2105 bytes",
            ]}
          />
          <ScreenshotCheckpoint label="ls -la showing all 5 evidence files" />
          <div className="p-3 rounded-lg border border-primary/20 bg-primary/5 text-xs font-mono space-y-0.5">
            <div><strong>Incident:</strong> INC-2024-LNX-0047</div>
            <div><strong>Attack:</strong> SSH Brute Force → Persistence → Credential Theft</div>
            <div><strong>IP:</strong> 185.220.101.45 | <strong>Backdoor:</strong> testuser (sudo+SSH)</div>
            <div><strong>Actions:</strong> Terminate session, lock testuser, reset passwords, block IP, report CERT-In (6h)</div>
          </div>
        </div>
      );

    case "troubleshooting":
      return (
        <div className="space-y-2 text-sm">
          {[
            { err: "Permission denied on auth.log", fix: "sudo cat /var/log/auth.log" },
            { err: "No such file: /var/log/auth.log", fix: "sudo journalctl -u sshd" },
            { err: "Command not found: lastlog", fix: "Check spelling (lowercase)" },
            { err: "grep returns nothing", fix: 'grep -i "failed" /var/log/auth.log' },
            { err: "'who' shows only your session", fix: "Expected in VM. Simulated output shown above." },
            { err: "journalctl too long", fix: 'Add --no-pager or --since/--until filters' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 p-2 rounded-lg border border-border/30 bg-card/50 text-xs">
              <span className="text-destructive font-medium whitespace-nowrap">❌ {item.err}</span>
              <span className="text-success">→ {item.fix}</span>
            </div>
          ))}
        </div>
      );

    case "checklist":
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {[
            'Identified suspicious root session (who)',
            'Documented 3-night pattern (last)',
            'Flagged unauthorized testuser (lastlog)',
            'Found 47 failed + 1 accepted login (grep)',
            'Confirmed testuser sudo membership (id)',
            'Found SSH authorized_keys backdoor',
            'Identified /etc/shadow access (sudo logs)',
            'Built timeline (journalctl)',
            'Exported 5 evidence files',
            'Documented full kill chain',
          ].map((item, i) => (
            <label key={i} className="flex items-center gap-2 p-2 rounded-lg border border-border/30 bg-card/50 cursor-pointer">
              <input type="checkbox" className="accent-emerald-500" />
              <span>{item}</span>
            </label>
          ))}
        </div>
      );

    case "learned":
      return (
        <div className="space-y-3 text-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
            {["who", "last", "lastlog", "grep", "journalctl", "id", "ls -la", "Evidence export"].map(s => (
              <div key={s} className="flex items-center gap-1 p-2 rounded-lg border border-border/30 bg-card/50">
                <CheckCircle2 className="w-3 h-3 text-success flex-shrink-0" />
                {s}
              </div>
            ))}
          </div>
          <div className="p-3 rounded-lg border border-primary/20 bg-primary/5 text-xs font-mono">
            <h4 className="font-semibold text-foreground mb-1">MITRE ATT&CK</h4>
            <div className="grid grid-cols-2 gap-1">
              <div><span className="text-amber-400">T1110.001</span> Brute Force</div>
              <div><span className="text-amber-400">T1136.001</span> Create Account</div>
              <div><span className="text-amber-400">T1098.004</span> SSH Keys</div>
              <div><span className="text-amber-400">T1078.003</span> Valid Accounts</div>
              <div><span className="text-amber-400">T1003</span> Credential Dump</div>
              <div><span className="text-amber-400">T1083</span> File Discovery</div>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
};

// ─── Main Page ───────────────────────────────────────────────
const FreeLinuxLab = () => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const { user } = useAuth();
  const navigate = useNavigate();

  const toggleSection = (id: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setExpandedSections(new Set(SECTIONS.map(s => s.id)));
  const collapseAll = () => setExpandedSections(new Set());

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-5xl">

          {/* ─── Hero ─── */}
          <section className="mb-12">
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {["CISCO CYBERSECURITY ESSENTIALS", "LAB SESSION", "HANDS-ON"].map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full border border-primary/40 bg-primary/10 text-xs font-bold tracking-widest text-primary">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight mb-4">
              <span className="text-primary">Investigating Suspicious Login Activity</span><br />
              <span className="text-foreground">on a Linux System</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              A complete 1-hour hands-on lab for learning Linux security fundamentals, authentication log analysis, and incident investigation methodology.
            </p>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[
                { icon: Clock, value: "60", label: "MINUTES" },
                { icon: BookOpen, value: "Beginner", label: "LEVEL" },
                { icon: Monitor, value: "VirtualBox", label: "PLATFORM" },
                { icon: Shield, value: "SOC L1", label: "TRACK" },
              ].map(stat => (
                <div key={stat.label} className="p-4 rounded-xl border border-border/50 bg-card/50">
                  <stat.icon className="w-5 h-5 text-primary mb-2" />
                  <div className="text-xl font-bold">{stat.value}</div>
                  <div className="text-xs text-muted-foreground tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ─── Timeline ─── */}
          <section className="mb-12">
            <h3 className="text-xs font-bold tracking-widest text-muted-foreground mb-4">LAB TIMELINE</h3>
            <div className="flex gap-1 mb-3">
              {TIMELINE.map(t => (
                <div key={t.label} className={cn("h-2 rounded-full flex-1", t.color)} />
              ))}
            </div>
            <div className="flex gap-1">
              {TIMELINE.map(t => (
                <div key={t.label} className="flex-1 text-center">
                  <div className="text-xs font-mono text-primary">{t.time}</div>
                  <div className="text-xs text-muted-foreground">{t.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ─── Start Lab CTA ─── */}
          <section className="mb-12 p-6 rounded-xl border border-primary/30 bg-primary/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-lg">Ready to start the interactive simulation?</h3>
              <p className="text-sm text-muted-foreground">Complete this lab inside our guided Lab Engine with scoring and progress tracking.</p>
            </div>
            {user ? (
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 gap-2"
                onClick={() => navigate('/labs')}
              >
                <Play className="w-4 h-4" />
                Launch Interactive Lab
              </Button>
            ) : (
              <Link to="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2">
                  <Play className="w-4 h-4" />
                  Register to Start Lab
                </Button>
              </Link>
            )}
          </section>

          {/* ─── Contents Grid ─── */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-bold tracking-widest text-muted-foreground">CONTENTS</h3>
              <div className="flex gap-2">
                <button onClick={expandAll} className="text-xs text-primary hover:underline">Expand All</button>
                <span className="text-muted-foreground">|</span>
                <button onClick={collapseAll} className="text-xs text-primary hover:underline">Collapse All</button>
              </div>
            </div>

            {/* Section Cards */}
            <div className="space-y-3">
              {SECTIONS.map(section => {
                const isExpanded = expandedSections.has(section.id);
                const Icon = section.icon;
                return (
                  <div key={section.id} className="rounded-xl border border-border/50 bg-card/50 overflow-hidden">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full flex items-center gap-4 px-5 py-4 hover:bg-secondary/30 transition-colors text-left"
                    >
                      <span className={cn("text-xs font-mono font-bold", section.color)}>{section.num}</span>
                      <Icon className={cn("w-4 h-4 flex-shrink-0", section.color)} />
                      <span className="font-semibold flex-1">{section.title}</span>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                    {isExpanded && (
                      <div className="px-5 pb-5 border-t border-border/30 pt-4">
                        <SectionContent id={section.id} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* ─── Bottom CTA ─── */}
          <section className="text-center py-8">
            <p className="text-muted-foreground mb-4">
              This lab is <span className="text-primary font-bold">FREE</span> for all registered users.
            </p>
            {!user && (
              <Link to="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  Register & Start Learning
                </Button>
              </Link>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default FreeLinuxLab;
