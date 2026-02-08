// SHADOWXLAB - Microsoft Sentinel SIEM Simulator
// Interactive KQL hunting and incident investigation

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  Search, Shield, Database, Activity, Terminal, Play,
  Clock, AlertTriangle, ChevronRight, Copy, Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SentinelSimulatorProps {
  mode: 'kql-hunting' | 'incident-investigation' | 'workbook';
  initialQuery?: string;
  onQueryRun?: (query: string, results: QueryResult[]) => void;
  onAction?: (action: string, data: unknown) => void;
  className?: string;
}

interface QueryResult {
  TimeGenerated: string;
  Computer: string;
  Account: string;
  EventID: number;
  Activity: string;
  Status?: string;
}

const sampleResults: QueryResult[] = [
  { TimeGenerated: '2024-01-15T14:32:45Z', Computer: 'WORKSTATION-015', Account: 'john.doe', EventID: 4688, Activity: 'Process Created: powershell.exe' },
  { TimeGenerated: '2024-01-15T14:32:46Z', Computer: 'WORKSTATION-015', Account: 'john.doe', EventID: 3, Activity: 'Network Connection: 185.220.101.45' },
  { TimeGenerated: '2024-01-15T14:32:48Z', Computer: 'WORKSTATION-015', Account: 'john.doe', EventID: 11, Activity: 'File Created: C:\\Users\\Public\\update.exe' },
  { TimeGenerated: '2024-01-15T14:32:50Z', Computer: 'WORKSTATION-015', Account: 'SYSTEM', EventID: 4688, Activity: 'Process Created: update.exe' },
  { TimeGenerated: '2024-01-15T14:32:52Z', Computer: 'WORKSTATION-015', Account: 'SYSTEM', EventID: 13, Activity: 'Registry Value Set: Run key modified' }
];

const sampleQueries = [
  {
    name: 'Encoded PowerShell Detection',
    query: `SecurityEvent
| where EventID == 4688
| where CommandLine contains "-enc" or CommandLine contains "-encoded"
| project TimeGenerated, Computer, Account, CommandLine
| take 100`,
    description: 'Find PowerShell executions with encoded commands'
  },
  {
    name: 'Failed Sign-ins',
    query: `SigninLogs
| where ResultType != 0
| summarize FailedAttempts = count() by UserPrincipalName, IPAddress
| where FailedAttempts > 5
| order by FailedAttempts desc`,
    description: 'Detect brute force attempts'
  },
  {
    name: 'Suspicious Network Connections',
    query: `DeviceNetworkEvents
| where RemotePort in (4444, 5555, 6666, 1337)
| project Timestamp, DeviceName, RemoteIP, RemotePort
| take 50`,
    description: 'Find connections to known malware ports'
  }
];

export const SentinelSimulator: React.FC<SentinelSimulatorProps> = ({
  mode,
  initialQuery = '',
  onQueryRun,
  onAction,
  className
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<QueryResult[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [queryTime, setQueryTime] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [selectedNav, setSelectedNav] = useState('logs');

  const navItems = [
    { id: 'logs', label: 'Logs', icon: Database },
    { id: 'incidents', label: 'Incidents', icon: AlertTriangle },
    { id: 'hunting', label: 'Hunting', icon: Search },
    { id: 'workbooks', label: 'Workbooks', icon: Activity }
  ];

  const runQuery = async () => {
    setIsRunning(true);
    setResults([]);
    
    // Simulate query execution
    const startTime = Date.now();
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setQueryTime(Date.now() - startTime);
    setResults(sampleResults);
    setIsRunning(false);
    onQueryRun?.(query, sampleResults);
  };

  const copyQuery = () => {
    navigator.clipboard.writeText(query);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const loadSampleQuery = (sampleQuery: typeof sampleQueries[0]) => {
    setQuery(sampleQuery.query);
    setResults([]);
    setQueryTime(null);
  };

  return (
    <div className={cn("rounded-xl border border-border/50 overflow-hidden bg-background", className)}>
      {/* Sentinel Header */}
      <div className="bg-[#5c2d91] text-white px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5" />
          <span className="font-semibold text-sm">Microsoft Sentinel</span>
        </div>
        <div className="text-xs opacity-70">
          Log Analytics Workspace: contoso-sentinel-ws
        </div>
      </div>

      <div className="flex min-h-[500px]">
        {/* Sidebar */}
        <div className="w-44 border-r border-border/50 bg-secondary/20 p-2">
          <div className="text-xs text-muted-foreground uppercase tracking-wider px-3 py-2">
            Threat Management
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedNav(item.id)}
                className={cn(
                  "w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors",
                  selectedNav === item.id 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-secondary/50"
                )}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}

          {/* Sample Queries */}
          <div className="mt-4 pt-4 border-t border-border/50">
            <div className="text-xs text-muted-foreground uppercase tracking-wider px-3 py-2">
              Sample Queries
            </div>
            {sampleQueries.map((sq, i) => (
              <button
                key={i}
                onClick={() => loadSampleQuery(sq)}
                className="w-full text-left px-3 py-2 text-xs hover:bg-secondary/50 rounded-md transition-colors"
              >
                <div className="font-medium text-foreground">{sq.name}</div>
                <div className="text-muted-foreground truncate">{sq.description}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Query Editor */}
          <div className="border-b border-border/50 p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">KQL Query Editor</span>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={copyQuery}
                  className="gap-1"
                >
                  {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                </Button>
                <Button 
                  size="sm" 
                  onClick={runQuery}
                  disabled={isRunning || !query.trim()}
                  className="gap-2 bg-[#5c2d91] hover:bg-[#5c2d91]/90"
                >
                  <Play className="w-4 h-4" />
                  {isRunning ? 'Running...' : 'Run'}
                </Button>
              </div>
            </div>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Enter your KQL query here..."
              className="w-full h-32 p-3 font-mono text-sm bg-[#1e1e1e] text-[#d4d4d4] rounded-lg border border-border/50 resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
              spellCheck={false}
            />
          </div>

          {/* Results */}
          <div className="flex-1 p-4 overflow-auto">
            {isRunning && (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <div className="text-sm text-muted-foreground">Executing query...</div>
                </div>
              </div>
            )}

            {!isRunning && results.length === 0 && (
              <div className="flex items-center justify-center h-full text-muted-foreground">
                <div className="text-center">
                  <Database className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Enter a KQL query and click Run to see results</p>
                </div>
              </div>
            )}

            {!isRunning && results.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="text-sm text-muted-foreground">
                    {results.length} records returned
                  </div>
                  {queryTime && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {queryTime}ms
                    </div>
                  )}
                </div>

                <div className="border border-border/50 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary/30 border-b border-border/50">
                      <tr>
                        <th className="text-left px-4 py-2 font-medium">TimeGenerated</th>
                        <th className="text-left px-4 py-2 font-medium">Computer</th>
                        <th className="text-left px-4 py-2 font-medium">Account</th>
                        <th className="text-left px-4 py-2 font-medium">EventID</th>
                        <th className="text-left px-4 py-2 font-medium">Activity</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((row, i) => (
                        <tr 
                          key={i} 
                          className={cn(
                            "border-b border-border/30 hover:bg-secondary/30 cursor-pointer",
                            row.Activity.includes('powershell') && "bg-destructive/5",
                            row.Activity.includes('update.exe') && "bg-warning/5"
                          )}
                          onClick={() => onAction?.('row-selected', row)}
                        >
                          <td className="px-4 py-2 font-mono text-xs">
                            {new Date(row.TimeGenerated).toLocaleTimeString()}
                          </td>
                          <td className="px-4 py-2">{row.Computer}</td>
                          <td className="px-4 py-2">{row.Account}</td>
                          <td className="px-4 py-2 font-mono">{row.EventID}</td>
                          <td className="px-4 py-2 text-muted-foreground truncate max-w-xs">
                            {row.Activity}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Query Insights */}
                <div className="mt-4 p-4 rounded-lg border border-warning/30 bg-warning/5">
                  <div className="flex items-center gap-2 text-warning mb-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="font-medium text-sm">Analysis Insight</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    This query reveals a suspicious execution chain: PowerShell with encoded command → 
                    Network connection to external IP → File creation → Process execution. 
                    This pattern is consistent with a malware download and execution (T1059.001 → T1105).
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentinelSimulator;
