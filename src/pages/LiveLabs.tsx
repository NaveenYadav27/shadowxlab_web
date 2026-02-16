// SHADOWXLAB — Live Labs: Hands-On Cybersecurity Lab Manual
// Enterprise SOC context from Module 1 — Investigating Suspicious Login Activity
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
  Eye, Wrench, ClipboardCheck, GraduationCap, Play,
  Copy, Check, Building2, Database, Users, Lock,
  Activity, Server, Globe, Zap
} from "lucide-react";

// ─── Command Block ───────────────────────────────────────────
const CommandBlock = ({ command, output, note }: { command: string; output?: string[]; note?: string }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="rounded-lg border border-border/50 bg-background/80 overflow-hidden my-2">
      <div className="flex items-center justify-between px-3 py-1.5 bg-secondary/40 border-b border-border/30">
        <span className="text-[10px] text-muted-foreground font-mono tracking-wider">COMMAND</span>
        <button onClick={handleCopy} className="text-[10px] text-muted-foreground hover:text-foreground flex items-center gap-1">
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="px-3 py-2 font-mono text-sm text-emerald-400">$ {command}</div>
      {output && (
        <div className="px-3 py-2 border-t border-border/30 font-mono text-[11px] text-muted-foreground space-y-0.5">
          {output.map((line, i) => <div key={i}>{line}</div>)}
        </div>
      )}
      {note && (
        <div className="px-3 py-1.5 border-t border-border/30 text-[11px] text-primary bg-primary/5">
          💡 {note}
        </div>
      )}
    </div>
  );
};

const ScreenshotCP = ({ label }: { label: string }) => (
  <div className="flex items-center gap-2 px-3 py-1.5 rounded border border-dashed border-amber-500/40 bg-amber-500/5 text-[11px] text-amber-400 my-1">
    <Monitor className="w-3 h-3 flex-shrink-0" />
    📸 {label}
  </div>
);

// ─── Section definitions ─────────────────────────────────────
const SECTIONS = [
  { id: "mission", num: "00", title: "Mission Briefing", icon: Building2, color: "text-cyan-400" },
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
  { time: "0–10 min", label: "Setup", color: "bg-emerald-500" },
  { time: "10–25 min", label: "Log Investigation", color: "bg-cyan-500" },
  { time: "25–40 min", label: "User Analysis", color: "bg-amber-500" },
  { time: "40–55 min", label: "Evidence Collection", color: "bg-blue-500" },
  { time: "55–60 min", label: "Review", color: "bg-violet-500" },
];

// ─── Enterprise context cards (from PPT Module 1) ────────────
const EnterpriseContext = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
    <div className="p-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5">
      <div className="flex items-center gap-2 mb-2">
        <Building2 className="w-4 h-4 text-cyan-400" />
        <span className="text-xs font-bold tracking-wider text-cyan-400">COMPANY</span>
      </div>
      <div className="text-sm font-semibold">Global Finance Bank</div>
      <div className="text-[11px] text-muted-foreground mt-1">42,891 active users • 2,405 TX/sec • Core Banking System ONLINE</div>
    </div>
    <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
      <div className="flex items-center gap-2 mb-2">
        <Database className="w-4 h-4 text-amber-400" />
        <span className="text-xs font-bold tracking-wider text-amber-400">DATA AT RISK</span>
      </div>
      <div className="text-sm font-semibold">Account Balances, SSN, Transfers</div>
      <div className="text-[11px] text-muted-foreground mt-1">Classification: CONFIDENTIAL • PCI-DSS regulated</div>
    </div>
    <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
      <div className="flex items-center gap-2 mb-2">
        <Shield className="w-4 h-4 text-emerald-400" />
        <span className="text-xs font-bold tracking-wider text-emerald-400">YOUR ROLE</span>
      </div>
      <div className="text-sm font-semibold">SOC L1 Analyst — Triage</div>
      <div className="text-[11px] text-muted-foreground mt-1">Monitor alerts • Filter false positives • Escalate threats</div>
    </div>
  </div>
);

// ─── Section Content ─────────────────────────────────────────
const SectionContent = ({ id }: { id: string }) => {
  switch (id) {
    case "mission":
      return (
        <div className="space-y-3 text-sm">
          <div className="p-4 rounded-lg border border-cyan-500/20 bg-cyan-500/5">
            <div className="text-xs font-bold text-cyan-400 mb-2 tracking-wider">INCIDENT TICKET: INC-2024-LNX-0047</div>
            <p className="text-muted-foreground text-xs">
              The NOC flagged unusual SSH traffic on <strong>PROD-LNX-01</strong> (production Linux server, Global Finance Bank).
              Multiple failed login attempts detected overnight. SOC Manager has assigned this to you for initial triage.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
            <div className="p-2 rounded-lg border border-border/30 bg-card/50 text-center">
              <Activity className="w-4 h-4 text-destructive mx-auto mb-1" />
              <div className="font-bold">47</div>
              <div className="text-muted-foreground">Failed Logins</div>
            </div>
            <div className="p-2 rounded-lg border border-border/30 bg-card/50 text-center">
              <Globe className="w-4 h-4 text-amber-400 mx-auto mb-1" />
              <div className="font-bold">External IP</div>
              <div className="text-muted-foreground">185.220.101.45</div>
            </div>
            <div className="p-2 rounded-lg border border-border/30 bg-card/50 text-center">
              <Clock className="w-4 h-4 text-blue-400 mx-auto mb-1" />
              <div className="font-bold">03:00 AM</div>
              <div className="text-muted-foreground">Attack Window</div>
            </div>
            <div className="p-2 rounded-lg border border-border/30 bg-card/50 text-center">
              <Server className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
              <div className="font-bold">PROD-LNX-01</div>
              <div className="text-muted-foreground">Target Server</div>
            </div>
          </div>
          <div className="p-3 rounded-lg border border-amber-500/20 bg-amber-500/5 text-[11px] text-amber-300">
            ⚠️ All activity is <strong>simulated via pre-seeded logs</strong>. No real attacks. You are learning investigation, not exploitation.
          </div>
        </div>
      );

    case "overview":
      return (
        <div className="space-y-3 text-sm">
          <div className="p-3 rounded-lg border border-primary/20 bg-primary/5">
            <h4 className="font-semibold text-foreground text-xs mb-1">OBJECTIVE</h4>
            <p className="text-muted-foreground text-xs">
              Investigate SSH brute-force attack on PROD-LNX-01. Identify compromised accounts, detect persistence mechanisms, export forensic evidence, and draft an incident summary for escalation to L2.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded-lg border border-border/30 bg-card/50">
              <span className="text-emerald-400 font-bold">CIA Impact:</span>
              <span className="text-muted-foreground ml-1">Confidentiality breach (/etc/shadow accessed)</span>
            </div>
            <div className="p-2 rounded-lg border border-border/30 bg-card/50">
              <span className="text-amber-400 font-bold">SOC Priority:</span>
              <span className="text-muted-foreground ml-1">P1 — Credential theft on production server</span>
            </div>
          </div>
        </div>
      );

    case "setup":
      return (
        <div className="space-y-2 text-sm">
          <div className="text-xs text-muted-foreground space-y-1">
            <p>1. VirtualBox → Start <strong>Cisco Cybersecurity Essentials VM</strong></p>
            <p>2. Network: <code className="text-emerald-400">NAT</code> (Settings → Network → Adapter 1)</p>
            <p>3. Login: <code className="text-emerald-400">analyst / cisco123</code></p>
          </div>
          <CommandBlock
            command="hostname && whoami && date"
            output={["PROD-LNX-01", "analyst", "Mon Jan 15 10:00:00 IST 2024"]}
          />
          <ScreenshotCP label="Terminal showing hostname, username, date" />
        </div>
      );

    case "tools":
      return (
        <div className="grid grid-cols-3 md:grid-cols-3 gap-2 text-xs">
          {[
            { cmd: "who", desc: "Active sessions" },
            { cmd: "last", desc: "Login history" },
            { cmd: "lastlog", desc: "Last login/user" },
            { cmd: "grep", desc: "Pattern search" },
            { cmd: "cat / less", desc: "Read files" },
            { cmd: "journalctl", desc: "System journal" },
            { cmd: "id", desc: "User privileges" },
            { cmd: "ls -la", desc: "File permissions" },
            { cmd: "useradd", desc: "Account mgmt" },
          ].map(t => (
            <div key={t.cmd} className="p-2 rounded-lg border border-border/30 bg-card/50">
              <code className="text-emerald-400 font-bold">{t.cmd}</code>
              <span className="text-muted-foreground ml-1">{t.desc}</span>
            </div>
          ))}
        </div>
      );

    case "tasks":
      return (
        <div className="space-y-4 text-sm">
          {/* Task 1 */}
          <Task num={1} title="Check Active Sessions">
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
            <ScreenshotCP label="'who' with suspicious root session" />
          </Task>

          {/* Task 2 */}
          <Task num={2} title="Review Login History">
            <CommandBlock
              command="last -n 15"
              output={[
                "root     pts/3   185.220.101.45   Mon Jan 15 03:42   still logged in",
                "root     pts/3   185.220.101.45   Sun Jan 14 02:15 - 04:30  (02:15)",
                "root     pts/3   185.220.101.45   Sat Jan 13 01:50 - 03:22  (01:32)",
                "sysadmin pts/0   10.0.1.10        Fri Jan 12 08:00 - 17:00  (09:00)",
              ]}
              note="Same external IP, 3 consecutive nights. Persistent access."
            />
            <ScreenshotCP label="'last' showing 3-night pattern" />
          </Task>

          {/* Task 3 */}
          <Task num={3} title="Check Last Login Per User">
            <CommandBlock
              command="lastlog"
              output={[
                "Username    Port     From             Latest",
                "root        pts/3    185.220.101.45   Mon Jan 15 03:42:18",
                "testuser    pts/4    192.168.1.100    Mon Jan 15 04:10:33  ← UNKNOWN",
                "backup      **Never logged in**",
              ]}
              note="'testuser' not authorized. Logged in 28 min after root compromise."
            />
            <ScreenshotCP label="'lastlog' with testuser flagged" />
          </Task>

          {/* Task 4 */}
          <Task num={4} title="Find Brute-Force Evidence">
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
            <ScreenshotCP label="Failed + successful login grep" />
          </Task>

          {/* Task 5 */}
          <Task num={5} title="Audit Suspicious Account">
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
            <ScreenshotCP label="id + SSH keys for testuser" />
          </Task>

          {/* Task 6 */}
          <Task num={6} title="Check Attacker Actions">
            <CommandBlock
              command='grep "sudo" /var/log/auth.log | grep "testuser"'
              output={[
                "Jan 15 04:15 sudo: testuser : COMMAND=/usr/bin/cat /etc/shadow",
                "Jan 15 04:18 sudo: testuser : COMMAND=/usr/bin/cat /etc/passwd",
                'Jan 15 04:22 sudo: testuser : COMMAND=/usr/bin/find / -name "*.conf"',
              ]}
              note="Password hashes read. All credentials compromised."
            />
            <ScreenshotCP label="Attacker sudo commands" />
          </Task>

          {/* Task 7 */}
          <Task num={7} title="Build Attack Timeline">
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
            <ScreenshotCP label="journalctl attack timeline" />
          </Task>
        </div>
      );

    case "scenario":
      return (
        <div className="space-y-3 text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5">
              <h4 className="text-xs font-bold text-emerald-400 mb-2">✅ NORMAL BASELINE</h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <div>sysadmin → 10.0.1.10, 08:00–17:30</div>
                <div>appuser → 10.0.1.25, 09:00–17:00</div>
                <div>backup/mysql → Never logged in</div>
              </div>
            </div>
            <div className="p-3 rounded-lg border border-destructive/20 bg-destructive/5">
              <h4 className="text-xs font-bold text-destructive mb-2">🚨 ABNORMAL INDICATORS</h4>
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
          <ScreenshotCP label="ls -la showing all 5 evidence files" />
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
            { err: "'who' shows only your session", fix: "Expected in VM. Simulated output above." },
            { err: "journalctl too long", fix: "Add --no-pager or --since/--until" },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-2 rounded-lg border border-border/30 bg-card/50 text-xs">
              <span className="text-destructive font-medium shrink-0">❌ {item.err}</span>
              <span className="text-emerald-400">→ {item.fix}</span>
            </div>
          ))}
        </div>
      );

    case "checklist":
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
          {[
            "Identified suspicious root session (who)",
            "Documented 3-night pattern (last)",
            "Flagged unauthorized testuser (lastlog)",
            "Found 47 failed + 1 accepted login (grep)",
            "Confirmed testuser sudo membership (id)",
            "Found SSH authorized_keys backdoor",
            "Identified /etc/shadow access (sudo logs)",
            "Built timeline (journalctl)",
            "Exported 5 evidence files",
            "Documented full kill chain",
          ].map((item, i) => (
            <label key={i} className="flex items-center gap-2 p-2 rounded-lg border border-border/30 bg-card/50 cursor-pointer hover:bg-card/80">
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
                <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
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

// ─── Task wrapper ────────────────────────────────────────────
const Task = ({ num, title, children }: { num: number; title: string; children: React.ReactNode }) => (
  <div>
    <h4 className="font-semibold text-foreground flex items-center gap-2 mb-2">
      <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">{num}</span>
      {title}
    </h4>
    {children}
  </div>
);

// ─── SOC Alert Queue (from PPT Slide 11) ─────────────────────
const SOCAlertQueue = () => (
  <div className="rounded-xl border border-border/50 bg-card/30 overflow-hidden mb-8">
    <div className="px-4 py-2 bg-destructive/10 border-b border-border/30 flex items-center gap-2">
      <Zap className="w-4 h-4 text-destructive" />
      <span className="text-xs font-bold tracking-wider text-destructive">L1 ALERT QUEUE — YOUR ASSIGNMENT</span>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="border-b border-border/30 text-muted-foreground">
            <th className="px-3 py-2 text-left">TIME</th>
            <th className="px-3 py-2 text-left">SEV</th>
            <th className="px-3 py-2 text-left">ALERT</th>
            <th className="px-3 py-2 text-left">SOURCE</th>
            <th className="px-3 py-2 text-left">STATUS</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-border/20 bg-destructive/5">
            <td className="px-3 py-2 font-mono">03:42</td>
            <td className="px-3 py-2"><span className="px-1.5 py-0.5 rounded bg-destructive/20 text-destructive font-bold">HIGH</span></td>
            <td className="px-3 py-2 font-semibold text-foreground">Brute Force: SSH Root Login</td>
            <td className="px-3 py-2 font-mono">185.220.101.45</td>
            <td className="px-3 py-2"><span className="text-amber-400 font-bold">ASSIGNED TO YOU</span></td>
          </tr>
          <tr className="border-b border-border/20">
            <td className="px-3 py-2 font-mono">10:41</td>
            <td className="px-3 py-2"><span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400">MED</span></td>
            <td className="px-3 py-2">Malicious Domain Request</td>
            <td className="px-3 py-2 font-mono">10.0.5.122</td>
            <td className="px-3 py-2 text-muted-foreground">Queued</td>
          </tr>
          <tr className="border-b border-border/20">
            <td className="px-3 py-2 font-mono">10:38</td>
            <td className="px-3 py-2"><span className="px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400">LOW</span></td>
            <td className="px-3 py-2">Account Lockout: j.doe</td>
            <td className="px-3 py-2 font-mono">INTERNAL</td>
            <td className="px-3 py-2 text-muted-foreground">Closed</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

// ─── Main Page ───────────────────────────────────────────────
const LiveLabs = () => {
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
          <section className="mb-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {["CISCO CYBERSECURITY ESSENTIALS", "LIVE LAB", "HANDS-ON", "MODULE 1"].map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full border border-primary/40 bg-primary/10 text-[10px] font-bold tracking-widest text-primary">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight mb-3">
              <span className="text-primary">Investigating Suspicious Login Activity</span><br />
              <span className="text-foreground">on a Linux System</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl">
              A complete 1-hour hands-on lab. You are an L1 SOC Analyst at Global Finance Bank. The SIEM flagged brute-force SSH activity on a production server. Begin investigation.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
              {[
                { icon: Clock, value: "60", label: "MINUTES" },
                { icon: BookOpen, value: "Beginner", label: "LEVEL" },
                { icon: Monitor, value: "VirtualBox", label: "PLATFORM" },
                { icon: Shield, value: "SOC L1", label: "TRACK" },
              ].map(stat => (
                <div key={stat.label} className="p-3 rounded-xl border border-border/50 bg-card/50">
                  <stat.icon className="w-4 h-4 text-primary mb-1.5" />
                  <div className="text-lg font-bold">{stat.value}</div>
                  <div className="text-[10px] text-muted-foreground tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ─── Enterprise Context ─── */}
          <EnterpriseContext />

          {/* ─── SOC Alert Queue ─── */}
          <SOCAlertQueue />

          {/* ─── Timeline ─── */}
          <section className="mb-8">
            <h3 className="text-[10px] font-bold tracking-widest text-muted-foreground mb-3">LAB TIMELINE</h3>
            <div className="flex gap-1 mb-2">
              {TIMELINE.map(t => (
                <div key={t.label} className={cn("h-1.5 rounded-full flex-1", t.color)} />
              ))}
            </div>
            <div className="flex gap-1">
              {TIMELINE.map(t => (
                <div key={t.label} className="flex-1 text-center">
                  <div className="text-[10px] font-mono text-primary">{t.time}</div>
                  <div className="text-[10px] text-muted-foreground">{t.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* ─── Start CTA ─── */}
          <section className="mb-8 p-4 rounded-xl border border-primary/30 bg-primary/5 flex flex-col md:flex-row items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold">Ready to start?</h3>
              <p className="text-xs text-muted-foreground">Complete this lab in the guided Lab Engine with scoring and progress tracking.</p>
            </div>
            {user ? (
              <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2" onClick={() => navigate('/labs')}>
                <Play className="w-4 h-4" /> Launch Lab
              </Button>
            ) : (
              <Link to="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2">
                  <Play className="w-4 h-4" /> Register to Start
                </Button>
              </Link>
            )}
          </section>

          {/* ─── Contents ─── */}
          <section className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-bold tracking-widest text-muted-foreground">CONTENTS</h3>
              <div className="flex gap-2 text-[10px]">
                <button onClick={expandAll} className="text-primary hover:underline">Expand All</button>
                <span className="text-muted-foreground">|</span>
                <button onClick={collapseAll} className="text-primary hover:underline">Collapse All</button>
              </div>
            </div>

            <div className="space-y-2">
              {SECTIONS.map(section => {
                const isExpanded = expandedSections.has(section.id);
                const Icon = section.icon;
                return (
                  <div key={section.id} className="rounded-xl border border-border/50 bg-card/50 overflow-hidden">
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors text-left"
                    >
                      <span className={cn("text-[10px] font-mono font-bold", section.color)}>{section.num}</span>
                      <Icon className={cn("w-4 h-4 flex-shrink-0", section.color)} />
                      <span className="font-semibold text-sm flex-1">{section.title}</span>
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>
                    {isExpanded && (
                      <div className="px-4 pb-4 border-t border-border/30 pt-3">
                        <SectionContent id={section.id} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* ─── Bottom CTA ─── */}
          <section className="text-center py-6">
            <p className="text-muted-foreground text-sm mb-3">
              This lab is <span className="text-primary font-bold">FREE</span> for all registered users.
            </p>
            {!user && (
              <Link to="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90">Register & Start Learning</Button>
              </Link>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LiveLabs;
