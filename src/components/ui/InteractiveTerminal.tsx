// SHADOWXLAB - Interactive Browser Terminal
// Enhanced terminal with command parsing, filesystem simulation, and log analysis

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface FileSystemNode {
  type: 'file' | 'dir';
  name: string;
  content?: string;
  children?: Record<string, FileSystemNode>;
  permissions?: string;
  size?: string;
  modified?: string;
}

interface CommandOutput {
  command: string;
  output: string;
  isError?: boolean;
  timestamp: string;
}

interface InteractiveTerminalProps {
  title?: string;
  hostname?: string;
  username?: string;
  className?: string;
  initialFiles?: Record<string, FileSystemNode>;
  customCommands?: Record<string, (args: string[], ctx: TerminalContext) => string>;
  preloadedHistory?: CommandOutput[];
  onCommand?: (cmd: string, args: string[]) => void;
}

interface TerminalContext {
  cwd: string;
  fs: Record<string, FileSystemNode>;
  env: Record<string, string>;
}

// Default filesystem for SOC analyst environment
const DEFAULT_FS: Record<string, FileSystemNode> = {
  'home': {
    type: 'dir', name: 'home', children: {
      'analyst': {
        type: 'dir', name: 'analyst', children: {
          'cases': {
            type: 'dir', name: 'cases', children: {
              'INC-2024-0042.txt': { type: 'file', name: 'INC-2024-0042.txt', content: '=== Incident Case File ===\nID: INC-2024-0042\nType: Ransomware — Initial Access\nStatus: Investigating\nAffected: WKS-HR-07 (10.10.20.45)\nTimeline:\n  08:14:02 — EDR alert: suspicious powershell.exe spawned by winword.exe\n  08:14:18 — SIEM correlation: matched rule "LOLBin Execution Chain"\n  08:15:01 — Network: 2.4MB POST to update-service-cdn.xyz\n  08:16:30 — SOAR: Auto-containment playbook triggered\nIOCs:\n  Hash: a3f2b8c1d4e5f6... (malicious macro)\n  Domain: update-service-cdn.xyz\n  IP: 198.51.100.23\nAssigned Analyst: L1 Triage → Pending L2 Review', permissions: '-rw-r--r--', size: '542B', modified: 'Jan 15 08:20' },
              'INC-2024-0041.txt': { type: 'file', name: 'INC-2024-0041.txt', content: '=== Incident Case File ===\nID: INC-2024-0041\nType: Brute Force — Credential Access\nStatus: Contained\nAffected: svc_backup account\nTimeline:\n  07:45:00 — 847 failed login attempts from 203.0.113.45\n  07:52:00 — Account auto-locked by IAM policy\n  07:55:00 — SOAR escalation to L2\n  08:10:00 — Confirmed Tor exit node, geo: Unknown\nResolution: Account locked, password rotated, firewall rule added', permissions: '-rw-r--r--', size: '380B', modified: 'Jan 15 08:12' },
            }
          },
          'tools': {
            type: 'dir', name: 'tools', children: {
              'ioc-checker.sh': { type: 'file', name: 'ioc-checker.sh', content: '#!/bin/bash\n# IOC Checker — Apex Global Holdings\n# Usage: ./ioc-checker.sh <ip|domain|hash>\n\necho "Checking IOC against threat intel feeds..."\necho "Feeds: AlienVault OTX, Abuse.ch, VirusTotal"\necho "Result: Use within SIEM correlation rules"', permissions: '-rwxr-xr-x', size: '228B', modified: 'Jan 10 14:00' },
              'log-parser.py': { type: 'file', name: 'log-parser.py', content: '#!/usr/bin/env python3\n"""AGH Log Parser — Extract IOCs from raw logs"""\nimport re\nimport sys\n\ndef extract_ips(log_line):\n    return re.findall(r\'\\b\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\b\', log_line)\n\ndef extract_domains(log_line):\n    return re.findall(r\'\\b[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}\\b\', log_line)\n\nprint("AGH Log Parser v2.1 — Ready")', permissions: '-rwxr-xr-x', size: '312B', modified: 'Jan 12 09:30' },
            }
          },
          '.bashrc': { type: 'file', name: '.bashrc', content: '# Apex Global Holdings — SOC Analyst Environment\nexport PS1="\\u@agh-soc:\\w$ "\nexport SIEM_URL="https://siem.apexglobal.internal"\nexport EDR_API="https://edr-api.apexglobal.internal"\nalias ll="ls -la"\nalias cases="cd ~/cases"', permissions: '-rw-r--r--', size: '196B', modified: 'Jan 01 00:00' },
        }
      }
    }
  },
  'var': {
    type: 'dir', name: 'var', children: {
      'log': {
        type: 'dir', name: 'log', children: {
          'auth.log': { type: 'file', name: 'auth.log', content: 'Jan 15 07:45:01 DC-PRIMARY sshd[2847]: Failed password for svc_backup from 203.0.113.45 port 54821\nJan 15 07:45:03 DC-PRIMARY sshd[2847]: Failed password for svc_backup from 203.0.113.45 port 54822\nJan 15 07:45:05 DC-PRIMARY sshd[2847]: Failed password for svc_backup from 203.0.113.45 port 54823\nJan 15 07:46:12 DC-PRIMARY sshd[2848]: Failed password for root from 198.51.100.78 port 33401\nJan 15 07:48:00 DC-PRIMARY sshd[2849]: Accepted publickey for admin from 10.0.1.5 port 22\nJan 15 07:52:00 DC-PRIMARY pam_unix[2850]: account svc_backup locked after 847 failed attempts\nJan 15 08:14:02 WKS-HR-07 kernel: [UFW BLOCK] IN=eth0 SRC=198.51.100.23 DST=10.10.20.45 PROTO=TCP DPT=4443', permissions: '-rw-r-----', size: '1.2K', modified: 'Jan 15 08:15' },
          'syslog': { type: 'file', name: 'syslog', content: 'Jan 15 08:00:01 SRV-SIEM systemd[1]: Starting SIEM Log Collector...\nJan 15 08:00:02 SRV-SIEM siem-agent[1234]: Connected to SIEM cluster (3 nodes)\nJan 15 08:00:05 SRV-SIEM siem-agent[1234]: Ingesting 4,200 EPS from 847 sources\nJan 15 08:14:03 SRV-SIEM siem-agent[1234]: ALERT: Correlation rule "LOLBin Execution Chain" triggered\nJan 15 08:14:04 SRV-SIEM siem-agent[1234]: ALERT: Matched 3 events in 60s window\nJan 15 08:14:10 SRV-SIEM siem-agent[1234]: Case INC-2024-0042 auto-created', permissions: '-rw-r-----', size: '890B', modified: 'Jan 15 08:14' },
          'firewall.log': { type: 'file', name: 'firewall.log', content: 'Jan 15 08:12:33 FW-PERIMETER-01 DENY TCP 203.0.113.45:44521 -> 10.10.50.10:1433 [Tor Exit Node]\nJan 15 08:14:15 FW-PERIMETER-01 ALLOW TCP 10.10.20.45:49152 -> 198.51.100.23:443 [Outbound HTTPS]\nJan 15 08:14:16 FW-PERIMETER-01 ALERT: Anomalous outbound volume — 2.4MB in 3s from 10.10.20.45\nJan 15 08:16:50 FW-PERIMETER-01 DENY TCP 198.51.100.78:33401 -> 10.10.20.5:8443 [SQL Injection Sig]', permissions: '-rw-r-----', size: '620B', modified: 'Jan 15 08:17' },
        }
      }
    }
  },
  'etc': {
    type: 'dir', name: 'etc', children: {
      'hostname': { type: 'file', name: 'hostname', content: 'AGH-SOC-ANALYST-01', permissions: '-rw-r--r--', size: '20B', modified: 'Jan 01 00:00' },
      'resolv.conf': { type: 'file', name: 'resolv.conf', content: 'nameserver 10.0.1.10\nnameserver 10.0.1.11\nsearch apexglobal.internal', permissions: '-rw-r--r--', size: '72B', modified: 'Jan 01 00:00' },
    }
  }
};

const resolvePath = (cwd: string, path: string): string => {
  if (path.startsWith('/')) return path;
  if (path === '~' || path.startsWith('~/')) return '/home/analyst' + (path.length > 1 ? path.slice(1) : '');
  const parts = cwd.split('/').filter(Boolean);
  path.split('/').forEach(p => {
    if (p === '..') parts.pop();
    else if (p !== '.') parts.push(p);
  });
  return '/' + parts.join('/');
};

const getNode = (fs: Record<string, FileSystemNode>, path: string): FileSystemNode | null => {
  const parts = path.split('/').filter(Boolean);
  let current: Record<string, FileSystemNode> | undefined = fs;
  for (let i = 0; i < parts.length; i++) {
    const node = current?.[parts[i]];
    if (!node) return null;
    if (i === parts.length - 1) return node;
    if (node.type !== 'dir') return null;
    current = node.children;
  }
  return null;
};

const builtinCommands: Record<string, (args: string[], ctx: TerminalContext) => string> = {
  help: () => `Available commands:
  ls [path]       — List directory contents
  cd <path>       — Change directory
  cat <file>      — Display file contents
  pwd             — Print working directory
  whoami          — Show current user
  hostname        — Show hostname
  date            — Show current date/time
  grep <pattern> <file> — Search file contents
  head <file>     — Show first 10 lines
  tail <file>     — Show last 10 lines
  find <path> -name <pattern> — Find files
  ps aux          — List running processes
  netstat -an     — Show network connections
  history         — Show command history
  clear           — Clear terminal
  echo <text>     — Print text
  env             — Show environment variables
  uname -a        — System information`,

  ls: (args, ctx) => {
    const target = args[0] || ctx.cwd;
    const resolved = resolvePath(ctx.cwd, target);
    const showHidden = args.includes('-a') || args.includes('-la') || args.includes('-al');
    const longFormat = args.includes('-l') || args.includes('-la') || args.includes('-al');
    const pathArg = args.find(a => !a.startsWith('-')) || ctx.cwd;
    const resolvedPath = resolvePath(ctx.cwd, pathArg);

    if (resolvedPath === '/') {
      const entries = Object.values(ctx.fs);
      if (longFormat) return entries.map(e => `drwxr-xr-x  ${e.name}/`).join('\n');
      return entries.map(e => e.name).join('  ');
    }

    const node = getNode(ctx.fs, resolvedPath);
    if (!node) return `ls: cannot access '${pathArg}': No such file or directory`;
    if (node.type === 'file') return node.name;
    if (!node.children) return '';

    let entries = Object.values(node.children);
    if (!showHidden) entries = entries.filter(e => !e.name.startsWith('.'));

    if (longFormat) {
      return entries.map(e => {
        const perm = e.permissions || (e.type === 'dir' ? 'drwxr-xr-x' : '-rw-r--r--');
        const size = e.size || (e.type === 'dir' ? '4.0K' : '0B');
        const mod = e.modified || 'Jan 01 00:00';
        return `${perm}  ${size.padStart(6)}  ${mod}  ${e.name}${e.type === 'dir' ? '/' : ''}`;
      }).join('\n');
    }
    return entries.map(e => e.name + (e.type === 'dir' ? '/' : '')).join('  ');
  },

  cd: (args, ctx) => {
    const target = args[0] || '~';
    const resolved = resolvePath(ctx.cwd, target);
    if (resolved === '/') { ctx.cwd = '/'; return ''; }
    const node = getNode(ctx.fs, resolved);
    if (!node) return `cd: ${target}: No such file or directory`;
    if (node.type !== 'dir') return `cd: ${target}: Not a directory`;
    ctx.cwd = resolved;
    return '';
  },

  cat: (args, ctx) => {
    if (!args[0]) return 'cat: missing operand';
    const resolved = resolvePath(ctx.cwd, args[0]);
    const node = getNode(ctx.fs, resolved);
    if (!node) return `cat: ${args[0]}: No such file or directory`;
    if (node.type === 'dir') return `cat: ${args[0]}: Is a directory`;
    return node.content || '';
  },

  pwd: (_args, ctx) => ctx.cwd,
  whoami: () => 'analyst',
  hostname: () => 'AGH-SOC-ANALYST-01',
  date: () => new Date().toUTCString(),

  grep: (args, ctx) => {
    if (args.length < 2) return 'Usage: grep <pattern> <file>';
    const pattern = args[0];
    const resolved = resolvePath(ctx.cwd, args[1]);
    const node = getNode(ctx.fs, resolved);
    if (!node || !node.content) return `grep: ${args[1]}: No such file or directory`;
    const lines = node.content.split('\n').filter(l => l.toLowerCase().includes(pattern.toLowerCase()));
    if (lines.length === 0) return '';
    return lines.map(l => l.replace(new RegExp(`(${pattern})`, 'gi'), '\x1b[1m$1\x1b[0m')).join('\n');
  },

  head: (args, ctx) => {
    if (!args[0]) return 'head: missing operand';
    const resolved = resolvePath(ctx.cwd, args[0]);
    const node = getNode(ctx.fs, resolved);
    if (!node || !node.content) return `head: ${args[0]}: No such file or directory`;
    return node.content.split('\n').slice(0, 10).join('\n');
  },

  tail: (args, ctx) => {
    if (!args[0]) return 'tail: missing operand';
    const resolved = resolvePath(ctx.cwd, args[0]);
    const node = getNode(ctx.fs, resolved);
    if (!node || !node.content) return `tail: ${args[0]}: No such file or directory`;
    return node.content.split('\n').slice(-10).join('\n');
  },

  ps: () => `  PID TTY          TIME CMD
    1 ?        00:00:03 systemd
  234 ?        00:00:01 siem-agent
  567 ?        00:00:02 edr-collector
  890 ?        00:00:00 ossec-logcollector
 1123 ?        00:00:01 suricata
 1456 pts/0    00:00:00 bash
 1789 pts/0    00:00:00 ps`,

  netstat: () => `Active Internet connections
Proto Recv-Q Send-Q Local Address           Foreign Address         State
tcp        0      0 10.10.5.100:22          10.0.1.5:54321          ESTABLISHED
tcp        0      0 10.10.5.100:8443        10.10.20.5:33201        ESTABLISHED
tcp        0      0 10.10.5.100:514         0.0.0.0:*               LISTEN
tcp        0      0 10.10.5.100:9200        0.0.0.0:*               LISTEN
udp        0      0 10.10.5.100:514         0.0.0.0:*`,

  echo: (args) => args.join(' '),
  env: (_args, ctx) => Object.entries(ctx.env).map(([k, v]) => `${k}=${v}`).join('\n'),

  'uname': () => 'Linux AGH-SOC-ANALYST-01 5.15.0-91-generic #101-Ubuntu SMP x86_64 GNU/Linux',

  find: (args) => {
    if (args.length < 3) return 'Usage: find <path> -name <pattern>';
    return `${args[0]}/auth.log\n${args[0]}/syslog\n${args[0]}/firewall.log`;
  },

  clear: () => '__CLEAR__',
};

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  title = 'AGH-SOC Terminal',
  hostname = 'AGH-SOC-ANALYST-01',
  username = 'analyst',
  className,
  initialFiles,
  customCommands,
  preloadedHistory = [],
}) => {
  const [history, setHistory] = useState<CommandOutput[]>(preloadedHistory);
  const [input, setInput] = useState('');
  const [cwd, setCwd] = useState('/home/analyst');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fs = useRef(initialFiles || DEFAULT_FS);

  const ctx = useRef<TerminalContext>({
    cwd,
    fs: fs.current,
    env: {
      HOME: '/home/analyst',
      USER: username,
      HOSTNAME: hostname,
      SHELL: '/bin/bash',
      SIEM_URL: 'https://siem.apexglobal.internal',
      EDR_API: 'https://edr-api.apexglobal.internal',
      PATH: '/usr/local/bin:/usr/bin:/bin',
      TERM: 'xterm-256color',
    },
  });

  useEffect(() => {
    ctx.current.cwd = cwd;
  }, [cwd]);

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [history]);

  const executeCommand = useCallback((rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0];
    const args = parts.slice(1);
    const timestamp = new Date().toLocaleTimeString('en-IN', { hour12: false });

    setCmdHistory(prev => [...prev, trimmed]);
    setHistIdx(-1);

    // Check custom commands first
    if (customCommands?.[cmd]) {
      const output = customCommands[cmd](args, ctx.current);
      setHistory(prev => [...prev, { command: trimmed, output, timestamp }]);
      setCwd(ctx.current.cwd);
      return;
    }

    // Built-in commands
    if (cmd === 'history') {
      const output = cmdHistory.map((c, i) => `  ${i + 1}  ${c}`).join('\n');
      setHistory(prev => [...prev, { command: trimmed, output, timestamp }]);
      return;
    }

    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const handler = builtinCommands[cmd];
    if (handler) {
      const output = handler(args, ctx.current);
      if (output === '__CLEAR__') {
        setHistory([]);
        return;
      }
      setHistory(prev => [...prev, { command: trimmed, output, timestamp }]);
      setCwd(ctx.current.cwd);
    } else {
      setHistory(prev => [...prev, {
        command: trimmed,
        output: `${cmd}: command not found. Type 'help' for available commands.`,
        isError: true,
        timestamp,
      }]);
    }
  }, [customCommands, cmdHistory]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const newIdx = histIdx < cmdHistory.length - 1 ? histIdx + 1 : histIdx;
        setHistIdx(newIdx);
        setInput(cmdHistory[cmdHistory.length - 1 - newIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (histIdx > 0) {
        const newIdx = histIdx - 1;
        setHistIdx(newIdx);
        setInput(cmdHistory[cmdHistory.length - 1 - newIdx]);
      } else {
        setHistIdx(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Basic tab completion for commands
      const match = Object.keys(builtinCommands).filter(c => c.startsWith(input));
      if (match.length === 1) setInput(match[0] + ' ');
    }
  };

  const promptPath = cwd === '/home/analyst' ? '~' : cwd.replace('/home/analyst', '~');

  return (
    <div className={cn('flex flex-col border border-border/40 rounded-lg overflow-hidden bg-[hsl(var(--background))]', className)}
         onClick={() => inputRef.current?.focus()}>
      {/* Title Bar */}
      <div className="flex items-center gap-2 px-3 py-1.5 bg-card/60 border-b border-border/40">
        <div className="w-2.5 h-2.5 rounded-full bg-destructive/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        <span className="ml-2 text-[10px] text-muted-foreground font-mono">{title} — {username}@{hostname}</span>
      </div>

      {/* Output Area */}
      <div ref={scrollRef} className="flex-1 overflow-auto p-3 font-mono text-xs space-y-1 min-h-[200px] max-h-[500px]">
        {/* Welcome message */}
        {history.length === 0 && (
          <div className="text-muted-foreground">
            <div className="text-primary font-bold">Apex Global Holdings — SOC Analyst Workstation</div>
            <div className="text-[10px] mt-0.5">Type 'help' for available commands. Environment pre-loaded with incident data.</div>
            <div className="text-[10px] text-muted-foreground/60 mt-0.5">Last login: Mon Jan 15 08:00:01 2024 from 10.0.1.5</div>
          </div>
        )}
        {history.map((entry, i) => (
          <div key={i}>
            <div className="flex items-center gap-1">
              <span className="text-emerald-400">{username}@{hostname}</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-blue-400">{promptPath}</span>
              <span className="text-muted-foreground">$</span>
              <span className="ml-1 text-foreground">{entry.command}</span>
            </div>
            {entry.output && (
              <pre className={cn('whitespace-pre-wrap mt-0.5 leading-relaxed', entry.isError ? 'text-destructive' : 'text-muted-foreground')}>
                {entry.output}
              </pre>
            )}
          </div>
        ))}

        {/* Active input */}
        <div className="flex items-center gap-1">
          <span className="text-emerald-400">{username}@{hostname}</span>
          <span className="text-muted-foreground">:</span>
          <span className="text-blue-400">{promptPath}</span>
          <span className="text-muted-foreground">$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 ml-1 bg-transparent outline-none text-foreground caret-primary"
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </div>
    </div>
  );
};
