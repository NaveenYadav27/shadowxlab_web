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
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>This lab simulates a real-world Linux security investigation. You will log into a Linux VM, analyze authentication logs, identify suspicious login patterns, audit user accounts, and compile forensic evidence — exactly as a SOC L1 analyst would during an incident.</p>
          <div className="p-4 rounded-lg border border-primary/20 bg-primary/5">
            <h4 className="font-semibold text-foreground mb-2">Lab Objective</h4>
            <p>By the end of this lab, students will be able to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Use Linux built-in tools to investigate authentication logs</li>
              <li>Identify brute-force login attempts and unauthorized account creation</li>
              <li>Audit user privileges and detect persistence mechanisms</li>
              <li>Document findings in an incident-ready evidence package</li>
              <li>Apply the "Observe → Analyze → Decide → Document" investigation mindset</li>
            </ul>
          </div>
          <div className="p-3 rounded-lg border border-amber-500/20 bg-amber-500/5 text-xs text-amber-300">
            <strong>⚠️ SIMULATION NOTICE:</strong> All suspicious activity in this lab is pre-seeded in log files. No real attacks are performed. This lab teaches INVESTIGATION, not exploitation.
          </div>
        </div>
      );

    case "setup":
      return (
        <div className="space-y-4 text-sm text-muted-foreground">
          <h4 className="font-semibold text-foreground">Step 1: Launch VirtualBox</h4>
          <p>Open Oracle VirtualBox → Select the Cisco Cybersecurity Essentials VM → Click <strong>Start</strong>.</p>
          
          <h4 className="font-semibold text-foreground mt-4">Step 2: Network Configuration</h4>
          <p>Set the VM network adapter to <strong>NAT</strong> mode (default). This lab runs entirely offline — no internet required.</p>
          <div className="p-3 rounded-lg bg-secondary/30 border border-border/30 text-xs font-mono">
            Settings → Network → Adapter 1 → Attached to: <span className="text-emerald-400">NAT</span>
          </div>

          <h4 className="font-semibold text-foreground mt-4">Step 3: Login to the VM</h4>
          <CommandBlock command="Username: analyst  |  Password: cisco123" note="Use the default NetAcad credentials unless your instructor changed them." />
          
          <h4 className="font-semibold text-foreground mt-4">Step 4: Verify Connectivity</h4>
          <CommandBlock 
            command="hostname && whoami && date" 
            output={["PROD-LNX-01", "analyst", "Mon Jan 15 10:00:00 IST 2024"]}
            note="Confirms you're on the right machine with the right user."
          />
          <ScreenshotCheckpoint label="Terminal showing hostname, username, and date" />
        </div>
      );

    case "tools":
      return (
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>This lab uses <strong>only Linux built-in commands</strong>. No external tools, no installations.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
            {[
              { cmd: "who", desc: "Shows currently logged-in users with their terminal, login time, and source IP" },
              { cmd: "last", desc: "Displays login history from /var/log/wtmp — who logged in, when, and for how long" },
              { cmd: "lastlog", desc: "Shows the most recent login for every user account on the system" },
              { cmd: "grep", desc: "Searches text patterns in files — essential for filtering auth logs" },
              { cmd: "cat / less", desc: "Reads file contents — cat for short files, less for scrolling through large logs" },
              { cmd: "journalctl", desc: "Queries the systemd journal with time-based and service-based filtering" },
              { cmd: "id", desc: "Shows user ID, group memberships, and privilege level" },
              { cmd: "ls -la", desc: "Lists files with permissions, ownership, timestamps — critical for file auditing" },
              { cmd: "passwd / useradd", desc: "Account management tools — used in demo mode only to understand attacker actions" },
            ].map((tool) => (
              <div key={tool.cmd} className="p-3 rounded-lg border border-border/30 bg-card/50">
                <code className="text-emerald-400 text-xs font-bold">{tool.cmd}</code>
                <p className="text-xs mt-1 text-muted-foreground">{tool.desc}</p>
              </div>
            ))}
          </div>
        </div>
      );

    case "tasks":
      return (
        <div className="space-y-6 text-sm text-muted-foreground">
          {/* Task 1 */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">1</span>
              Check Active Sessions
            </h4>
            <p><strong>What you're doing:</strong> Identifying who is currently connected to the server.</p>
            <p><strong>Why it matters:</strong> An unauthorized active session means the attacker may be on the system RIGHT NOW.</p>
            <CommandBlock
              command="who"
              output={[
                "sysadmin   pts/0   2024-01-15 08:32 (10.0.1.10)",
                "appuser    pts/1   2024-01-15 09:15 (10.0.1.25)",
                "analyst    pts/2   2024-01-15 10:00 (10.0.1.30)",
                "root       pts/3   2024-01-15 03:42 (185.220.101.45)"
              ]}
              note="Look at the LAST line. Root login from an external IP at 3:42 AM — this is suspicious."
            />
            <ScreenshotCheckpoint label="'who' output highlighting the suspicious root session" />
          </div>

          {/* Task 2 */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">2</span>
              Review Login History
            </h4>
            <p><strong>What you're doing:</strong> Checking historical logins to find patterns.</p>
            <p><strong>Why it matters:</strong> A single suspicious login could be accidental. A PATTERN confirms malicious intent.</p>
            <CommandBlock
              command="last -n 15"
              output={[
                "root     pts/3   185.220.101.45   Mon Jan 15 03:42   still logged in",
                "sysadmin pts/0   10.0.1.10        Mon Jan 15 08:32   still logged in",
                "appuser  pts/1   10.0.1.25        Mon Jan 15 09:15   still logged in",
                "root     pts/3   185.220.101.45   Sun Jan 14 02:15 - 04:30  (02:15)",
                "root     pts/3   185.220.101.45   Sat Jan 13 01:50 - 03:22  (01:32)",
                "sysadmin pts/0   10.0.1.10        Fri Jan 12 08:00 - 17:00  (09:00)",
                "dbadmin  pts/1   10.0.1.20        Fri Jan 12 09:30 - 16:45  (07:15)",
              ]}
              note="Root logged in from the SAME external IP 3 nights in a row. Sessions get longer each time. This is persistent unauthorized access."
            />
            <CommandBlock command="last root" note="Filter to show ONLY root login history for focused analysis." />
            <ScreenshotCheckpoint label="'last' output showing the 3-night pattern" />
          </div>

          {/* Task 3 */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">3</span>
              Check Last Login Per User
            </h4>
            <p><strong>What you're doing:</strong> Identifying unexpected or dormant accounts that recently became active.</p>
            <p><strong>Why it matters:</strong> Attackers create accounts or activate dormant ones to maintain persistent access.</p>
            <CommandBlock
              command="lastlog"
              output={[
                "Username    Port     From             Latest",
                "root        pts/3    185.220.101.45   Mon Jan 15 03:42:18 +0530 2024",
                "sysadmin    pts/0    10.0.1.10        Mon Jan 15 08:32:05 +0530 2024",
                "appuser     pts/1    10.0.1.25        Mon Jan 15 09:15:22 +0530 2024",
                "testuser    pts/4    192.168.1.100    Mon Jan 15 04:10:33 +0530 2024",
                "backup      **Never logged in**",
                "mysql       **Never logged in**"
              ]}
              note="'testuser' is NOT in the authorized user list. It logged in 28 minutes AFTER the suspicious root session — the attacker likely created this account."
            />
            <ScreenshotCheckpoint label="'lastlog' output with testuser highlighted" />
          </div>

          {/* Task 4 */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">4</span>
              Search for Failed Login Attempts
            </h4>
            <p><strong>What you're doing:</strong> Searching authentication logs for brute-force evidence.</p>
            <p><strong>Why it matters:</strong> Brute-force attacks generate many failed login attempts before a success.</p>
            <CommandBlock
              command='grep "Failed password" /var/log/auth.log | grep "185.220.101.45"'
              output={[
                "Jan 15 03:00:12 PROD-LNX-01 sshd[4501]: Failed password for root from 185.220.101.45 port 52341 ssh2",
                "Jan 15 03:00:14 PROD-LNX-01 sshd[4502]: Failed password for root from 185.220.101.45 port 52342 ssh2",
                "Jan 15 03:00:16 PROD-LNX-01 sshd[4503]: Failed password for root from 185.220.101.45 port 52343 ssh2",
                "... (47 total entries)",
              ]}
            />
            <CommandBlock
              command='grep "Failed password" /var/log/auth.log | grep "185.220.101.45" | wc -l'
              output={["47"]}
              note="47 failed attempts from the same IP = automated brute-force attack."
            />
            <CommandBlock
              command='grep "Accepted password" /var/log/auth.log | grep "185.220.101.45"'
              output={["Jan 15 03:42:18 PROD-LNX-01 sshd[4521]: Accepted password for root from 185.220.101.45 port 52389 ssh2"]}
              note="Attempt #48 succeeded. The attacker cracked the root password."
            />
            <ScreenshotCheckpoint label="grep output showing failed + successful login" />
          </div>

          {/* Task 5 */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">5</span>
              Audit the Suspicious Account
            </h4>
            <p><strong>What you're doing:</strong> Checking the privileges and configuration of the unknown "testuser" account.</p>
            <p><strong>Why it matters:</strong> Attackers create accounts with elevated privileges for persistent access.</p>
            <CommandBlock
              command="id testuser"
              output={["uid=1005(testuser) gid=1005(testuser) groups=1005(testuser),27(sudo)"]}
              note="testuser is in the SUDO group — this means it has ROOT-level privileges!"
            />
            <CommandBlock
              command="grep testuser /etc/passwd"
              output={["testuser:x:1005:1005::/home/testuser:/bin/bash"]}
            />
            <CommandBlock
              command="ls -la /home/testuser/.ssh/"
              output={[
                "total 12",
                "drwx------ 2 testuser testuser 4096 Jan 15 04:12 .",
                "-rw------- 1 testuser testuser  571 Jan 15 04:12 authorized_keys"
              ]}
              note="SSH keys installed! The attacker can log in without a password even if root password is changed."
            />
            <ScreenshotCheckpoint label="id output + SSH keys listing for testuser" />
          </div>

          {/* Task 6 */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">6</span>
              Check What the Attacker Did
            </h4>
            <p><strong>What you're doing:</strong> Searching sudo logs to see what commands the attacker ran with elevated privileges.</p>
            <p><strong>Why it matters:</strong> Knowing what the attacker accessed determines the scope of the breach.</p>
            <CommandBlock
              command='grep "sudo" /var/log/auth.log | grep "testuser"'
              output={[
                "Jan 15 04:15 PROD-LNX-01 sudo: testuser : TTY=pts/4 ; COMMAND=/usr/bin/cat /etc/shadow",
                "Jan 15 04:18 PROD-LNX-01 sudo: testuser : TTY=pts/4 ; COMMAND=/usr/bin/cat /etc/passwd",
                'Jan 15 04:22 PROD-LNX-01 sudo: testuser : TTY=pts/4 ; COMMAND=/usr/bin/find / -name "*.conf"',
              ]}
              note="The attacker read /etc/shadow (password hashes), /etc/passwd (user list), and searched for .conf files (may contain stored credentials). ALL system passwords are now compromised."
            />
            <ScreenshotCheckpoint label="sudo log entries showing attacker's commands" />
          </div>

          {/* Task 7 */}
          <div className="space-y-3">
            <h4 className="font-semibold text-foreground flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold">7</span>
              Build the Timeline with journalctl
            </h4>
            <p><strong>What you're doing:</strong> Creating a structured timeline of the entire attack using the systemd journal.</p>
            <p><strong>Why it matters:</strong> A timeline is the backbone of any incident report.</p>
            <CommandBlock
              command='journalctl --since "2024-01-15 03:00" --until "2024-01-15 05:00" -u sshd --no-pager'
              output={[
                "Jan 15 03:00-03:41 — 47 failed SSH attempts for root from 185.220.101.45",
                "Jan 15 03:42:18   — Successful root login from 185.220.101.45",
                "Jan 15 04:08:44   — useradd command executed (testuser created)",
                "Jan 15 04:10:33   — Successful login for testuser from 192.168.1.100",
                "Jan 15 04:12:01   — SSH key installed in /home/testuser/.ssh/",
              ]}
              note="Complete kill chain: Brute-force → Root access → Backdoor account → SSH key persistence → Credential theft."
            />
            <ScreenshotCheckpoint label="journalctl timeline showing the full attack chain" />
          </div>
        </div>
      );

    case "scenario":
      return (
        <div className="space-y-4 text-sm text-muted-foreground">
          <div className="p-4 rounded-lg border border-destructive/20 bg-destructive/5">
            <h4 className="font-semibold text-foreground mb-2">⚠️ Simulated Incident Scenario</h4>
            <p>The sysadmin noticed unusual network activity on PROD-LNX-01 and filed Incident Ticket INC-2024-LNX-0047. Your investigation reveals:</p>
          </div>

          <h4 className="font-semibold text-foreground">What Looks NORMAL</h4>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li><code className="text-emerald-400">sysadmin</code> from 10.0.1.10 during 08:00-17:30 — authorized admin, business hours</li>
            <li><code className="text-emerald-400">appuser</code> from 10.0.1.25 during 09:00-17:00 — application service, expected</li>
            <li><code className="text-emerald-400">dbadmin</code> from 10.0.1.20 during 09:00-17:00 — database operations, expected</li>
            <li><code className="text-emerald-400">backup</code> / <code className="text-emerald-400">mysql</code> — never logged in interactively, correct for service accounts</li>
          </ul>

          <h4 className="font-semibold text-foreground">What Looks ABNORMAL</h4>
          <ul className="list-disc list-inside space-y-1 text-xs">
            <li><code className="text-destructive">root</code> from <code className="text-destructive">185.220.101.45</code> (external IP) at 03:42 — root should NEVER login directly via SSH</li>
            <li><code className="text-destructive">47 failed passwords</code> in 42 minutes — automated brute-force attack</li>
            <li><code className="text-destructive">testuser</code> — account doesn't exist in authorized user list, created DURING suspicious root session</li>
            <li><code className="text-destructive">sudo group membership</code> on testuser — attacker granted themselves root-equivalent privileges</li>
            <li><code className="text-destructive">SSH authorized_keys</code> installed — passwordless persistent access backdoor</li>
            <li><code className="text-destructive">/etc/shadow</code> accessed — all password hashes compromised</li>
          </ul>

          <div className="p-4 rounded-lg border border-primary/20 bg-primary/5 mt-4">
            <h4 className="font-semibold text-foreground mb-2">🧠 Analyst Thinking Guide</h4>
            <ol className="list-decimal list-inside space-y-1 text-xs">
              <li><strong>Don't assume</strong> — Verify every finding with at least two log sources</li>
              <li><strong>Follow the timeline</strong> — Events in sequence reveal cause and effect</li>
              <li><strong>Ask "What's the attacker's goal?"</strong> — Each action serves a purpose</li>
              <li><strong>Think about what you DON'T see</strong> — Did the attacker delete logs? Install malware?</li>
              <li><strong>Contain before you remediate</strong> — Stop the bleeding, then fix the wound</li>
            </ol>
          </div>
        </div>
      );

    case "evidence":
      return (
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>Compile the following evidence for your incident report:</p>

          <h4 className="font-semibold text-foreground">1. Export Auth Logs</h4>
          <CommandBlock
            command='grep "185.220.101.45" /var/log/auth.log > /tmp/evidence_attacker_ip.log'
            note="Saves all log entries from the attacker's IP to an evidence file."
          />

          <h4 className="font-semibold text-foreground">2. Export User Account Evidence</h4>
          <CommandBlock command="id testuser > /tmp/evidence_testuser_privs.txt" />
          <CommandBlock command="cat /home/testuser/.ssh/authorized_keys > /tmp/evidence_ssh_keys.txt" />

          <h4 className="font-semibold text-foreground">3. Export Sudo Activity</h4>
          <CommandBlock command='grep "testuser" /var/log/auth.log | grep "sudo" > /tmp/evidence_sudo_activity.log' />

          <h4 className="font-semibold text-foreground">4. Export Timeline</h4>
          <CommandBlock command='journalctl --since "2024-01-15 03:00" --until "2024-01-15 05:00" -u sshd --no-pager > /tmp/evidence_timeline.log' />

          <h4 className="font-semibold text-foreground mt-4">5. Verify All Evidence Files</h4>
          <CommandBlock
            command="ls -la /tmp/evidence_*"
            output={[
              "-rw-r--r-- 1 analyst analyst 4521 Jan 15 10:30 /tmp/evidence_attacker_ip.log",
              "-rw-r--r-- 1 analyst analyst   89 Jan 15 10:31 /tmp/evidence_testuser_privs.txt",
              "-rw-r--r-- 1 analyst analyst  571 Jan 15 10:31 /tmp/evidence_ssh_keys.txt",
              "-rw-r--r-- 1 analyst analyst  342 Jan 15 10:32 /tmp/evidence_sudo_activity.log",
              "-rw-r--r-- 1 analyst analyst 2105 Jan 15 10:32 /tmp/evidence_timeline.log",
            ]}
          />
          <ScreenshotCheckpoint label="ls -la showing all 5 evidence files" />

          <div className="p-4 rounded-lg border border-primary/20 bg-primary/5 mt-4">
            <h4 className="font-semibold text-foreground mb-2">📋 Incident Summary (Document This)</h4>
            <div className="text-xs space-y-1 font-mono">
              <div><strong>Incident ID:</strong> INC-2024-LNX-0047</div>
              <div><strong>Attack Type:</strong> SSH Brute Force → Account Persistence → Credential Theft</div>
              <div><strong>Attacker IP:</strong> 185.220.101.45 (External)</div>
              <div><strong>Compromised Account:</strong> root</div>
              <div><strong>Backdoor Account:</strong> testuser (sudo, SSH keys)</div>
              <div><strong>Data Accessed:</strong> /etc/shadow, /etc/passwd, *.conf files</div>
              <div><strong>Duration:</strong> 3 nights (Jan 13-15, 2024)</div>
              <div><strong>Immediate Actions Required:</strong></div>
              <div className="pl-4">1. Terminate root session from 185.220.101.45</div>
              <div className="pl-4">2. Lock testuser account & remove SSH keys</div>
              <div className="pl-4">3. Force password reset for ALL accounts</div>
              <div className="pl-4">4. Block 185.220.101.45 at firewall</div>
              <div className="pl-4">5. Report to CERT-In within 6 hours</div>
            </div>
          </div>
        </div>
      );

    case "troubleshooting":
      return (
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>Common beginner mistakes and how to fix them:</p>
          {[
            {
              error: '"Permission denied" when reading auth.log',
              fix: "Use sudo: sudo cat /var/log/auth.log — Auth logs require root privileges to read.",
            },
            {
              error: '"No such file or directory" for /var/log/auth.log',
              fix: "Some distributions use journalctl instead. Try: sudo journalctl -u sshd",
            },
            {
              error: '"Command not found" for lastlog',
              fix: "Ensure you're typing the command correctly (lowercase). If missing, try: sudo apt install login",
            },
            {
              error: "grep returns nothing",
              fix: 'Check your spelling and quotes. Use: grep -i "failed" /var/log/auth.log (case-insensitive)',
            },
            {
              error: "'who' shows only your own session",
              fix: "This is expected in a lab VM. In production, you'd see all active users. The simulated output in this lab includes pre-seeded entries.",
            },
            {
              error: "journalctl output is too long",
              fix: 'Add --no-pager to see all output at once, or use time filters: --since "2024-01-15 03:00"',
            },
          ].map((item, i) => (
            <div key={i} className="p-3 rounded-lg border border-border/30 bg-card/50">
              <div className="text-xs font-semibold text-destructive mb-1">❌ {item.error}</div>
              <div className="text-xs text-success">✅ {item.fix}</div>
            </div>
          ))}
        </div>
      );

    case "checklist":
      return (
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>To prove lab completion, verify you can demonstrate each item:</p>
          {[
            'Ran "who" and identified the suspicious root session from an external IP',
            'Ran "last" and documented the 3-night access pattern from 185.220.101.45',
            'Ran "lastlog" and identified the unauthorized "testuser" account',
            'Used grep to find 47 failed login attempts + 1 successful login',
            'Used "id" to confirm testuser has sudo group membership',
            'Found SSH authorized_keys file in /home/testuser/.ssh/',
            'Used grep to identify /etc/shadow and /etc/passwd access in sudo logs',
            'Built a timeline using journalctl with --since and --until filters',
            'Exported 5 evidence files to /tmp/evidence_*',
            'Documented the complete attack chain: Brute-force → Root → Persistence → Credential Theft',
          ].map((item, i) => (
            <label key={i} className="flex items-start gap-3 p-3 rounded-lg border border-border/30 bg-card/50 hover:bg-card/80 cursor-pointer">
              <input type="checkbox" className="mt-0.5 accent-emerald-500" />
              <span className="text-xs">{item}</span>
            </label>
          ))}
        </div>
      );

    case "learned":
      return (
        <div className="space-y-4 text-sm text-muted-foreground">
          <h4 className="font-semibold text-foreground">Technical Skills Acquired</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              "Active session monitoring with 'who'",
              "Login history analysis with 'last'",
              "Per-user login auditing with 'lastlog'",
              "Log searching with 'grep' and pattern matching",
              "Structured log queries with 'journalctl'",
              "User privilege auditing with 'id'",
              "File permission analysis with 'ls -la'",
              "Evidence preservation and export",
            ].map((skill) => (
              <div key={skill} className="flex items-center gap-2 text-xs">
                <CheckCircle2 className="w-3 h-3 text-success flex-shrink-0" />
                {skill}
              </div>
            ))}
          </div>

          <h4 className="font-semibold text-foreground mt-4">Security Mindset Developed</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {[
              "Establish baseline before looking for anomalies",
              "Correlate events across multiple log sources",
              "Follow the timeline — sequence reveals intent",
              "Document everything for the next analyst",
              "Contain ALL access paths simultaneously",
              "Think like the attacker to understand their actions",
            ].map((mindset) => (
              <div key={mindset} className="flex items-center gap-2 text-xs">
                <Shield className="w-3 h-3 text-primary flex-shrink-0" />
                {mindset}
              </div>
            ))}
          </div>

          <div className="p-4 rounded-lg border border-primary/20 bg-primary/5 mt-4">
            <h4 className="font-semibold text-foreground mb-2">MITRE ATT&CK Mapping</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-mono">
              <div><span className="text-amber-400">T1110.001</span> — Brute Force: Password Guessing</div>
              <div><span className="text-amber-400">T1136.001</span> — Create Account: Local Account</div>
              <div><span className="text-amber-400">T1098.004</span> — SSH Authorized Keys</div>
              <div><span className="text-amber-400">T1078.003</span> — Valid Accounts: Local</div>
              <div><span className="text-amber-400">T1003</span> — OS Credential Dumping</div>
              <div><span className="text-amber-400">T1083</span> — File and Directory Discovery</div>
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
