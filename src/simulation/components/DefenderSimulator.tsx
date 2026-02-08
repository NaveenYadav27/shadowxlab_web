// SHADOWXLAB - Microsoft Defender Portal Simulator
// Interactive simulation of Defender XDR for hands-on threat investigation

import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  Shield, AlertTriangle, Monitor, Activity, Search, Bell,
  ChevronRight, Clock, MapPin, Terminal, FileCode, User,
  Laptop, Server, Mail, Globe, Lock, Eye, Play, Pause
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Alert {
  id: string;
  title: string;
  severity: 'high' | 'medium' | 'low' | 'informational';
  status: 'new' | 'in_progress' | 'resolved';
  category: string;
  device: string;
  user: string;
  time: string;
  description: string;
  mitreTactic?: string;
  mitreTechnique?: string;
}

interface Device {
  id: string;
  name: string;
  os: string;
  riskLevel: 'high' | 'medium' | 'low' | 'none';
  lastSeen: string;
  user: string;
  status: 'online' | 'offline';
}

interface DefenderSimulatorProps {
  mode: 'alert-queue' | 'device-timeline' | 'incident-view' | 'hunting';
  alerts?: Alert[];
  devices?: Device[];
  onAction?: (action: string, data: unknown) => void;
  className?: string;
}

const defaultAlerts: Alert[] = [
  {
    id: 'ALT-001',
    title: 'Suspicious PowerShell command execution',
    severity: 'high',
    status: 'new',
    category: 'Execution',
    device: 'WORKSTATION-015',
    user: 'john.doe',
    time: '5 min ago',
    description: 'PowerShell executed encoded command attempting to download payload from external URL',
    mitreTactic: 'Execution',
    mitreTechnique: 'T1059.001'
  },
  {
    id: 'ALT-002',
    title: 'Credential dumping tool detected',
    severity: 'high',
    status: 'new',
    category: 'Credential Access',
    device: 'WORKSTATION-015',
    user: 'john.doe',
    time: '8 min ago',
    description: 'Mimikatz-like behavior detected attempting to access LSASS memory',
    mitreTactic: 'Credential Access',
    mitreTechnique: 'T1003.001'
  },
  {
    id: 'ALT-003',
    title: 'Unusual outbound connection',
    severity: 'medium',
    status: 'in_progress',
    category: 'Command and Control',
    device: 'WORKSTATION-015',
    user: 'john.doe',
    time: '12 min ago',
    description: 'Connection to known C2 infrastructure detected',
    mitreTactic: 'Command and Control',
    mitreTechnique: 'T1071.001'
  }
];

const timelineEvents = [
  { time: '14:32:45', type: 'process', action: 'Process created', details: 'powershell.exe -enc SQBFAFgA...', severity: 'high' },
  { time: '14:32:46', type: 'network', action: 'Connection', details: 'Connected to 185.220.101.45:443', severity: 'high' },
  { time: '14:32:48', type: 'file', action: 'File created', details: 'C:\\Users\\Public\\update.exe', severity: 'high' },
  { time: '14:32:50', type: 'process', action: 'Process created', details: 'update.exe', severity: 'high' },
  { time: '14:32:52', type: 'registry', action: 'Registry modified', details: 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run', severity: 'medium' },
  { time: '14:33:01', type: 'process', action: 'Process created', details: 'cmd.exe /c whoami', severity: 'low' },
  { time: '14:33:05', type: 'network', action: 'DNS query', details: 'evil-c2.malware.com', severity: 'high' }
];

export const DefenderSimulator: React.FC<DefenderSimulatorProps> = ({
  mode,
  alerts = defaultAlerts,
  onAction,
  className
}) => {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [selectedNav, setSelectedNav] = useState('alerts');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTimelineIndex, setCurrentTimelineIndex] = useState(0);

  const navItems = [
    { id: 'incidents', label: 'Incidents', icon: Shield },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
    { id: 'devices', label: 'Devices', icon: Monitor },
    { id: 'hunting', label: 'Hunting', icon: Search }
  ];

  const handleAlertClick = (alert: Alert) => {
    setSelectedAlert(alert);
    onAction?.('alert-selected', alert);
  };

  const playTimeline = () => {
    setIsPlaying(true);
    let index = 0;
    const interval = setInterval(() => {
      if (index >= timelineEvents.length - 1) {
        clearInterval(interval);
        setIsPlaying(false);
      } else {
        index++;
        setCurrentTimelineIndex(index);
      }
    }, 1500);
  };

  return (
    <div className={cn("rounded-xl border border-border/50 overflow-hidden bg-background", className)}>
      {/* Defender Header */}
      <div className="bg-[#107c10] text-white px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <span className="font-semibold text-sm">Microsoft Defender</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Search className="w-4 h-4 opacity-70" />
          <Bell className="w-4 h-4 opacity-70" />
        </div>
      </div>

      <div className="flex min-h-[450px]">
        {/* Sidebar */}
        <div className="w-44 border-r border-border/50 bg-secondary/20 p-2">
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
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {mode === 'alert-queue' && (
            <AlertQueueView 
              alerts={alerts} 
              selectedAlert={selectedAlert}
              onSelectAlert={handleAlertClick}
            />
          )}
          {mode === 'device-timeline' && (
            <DeviceTimelineView 
              events={timelineEvents}
              currentIndex={currentTimelineIndex}
              isPlaying={isPlaying}
              onPlay={playTimeline}
              onPause={() => setIsPlaying(false)}
            />
          )}
        </div>

        {/* Alert Detail Panel */}
        {selectedAlert && mode === 'alert-queue' && (
          <AlertDetailPanel 
            alert={selectedAlert}
            onClose={() => setSelectedAlert(null)}
            onAction={onAction}
          />
        )}
      </div>
    </div>
  );
};

// Alert Queue View
const AlertQueueView: React.FC<{
  alerts: Alert[];
  selectedAlert: Alert | null;
  onSelectAlert: (alert: Alert) => void;
}> = ({ alerts, selectedAlert, onSelectAlert }) => (
  <div className="p-4">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-lg font-semibold">Alert queue</h2>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-destructive" />
          High: {alerts.filter(a => a.severity === 'high').length}
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-warning" />
          Medium: {alerts.filter(a => a.severity === 'medium').length}
        </span>
      </div>
    </div>

    <div className="space-y-2">
      {alerts.map((alert) => (
        <div
          key={alert.id}
          onClick={() => onSelectAlert(alert)}
          className={cn(
            "p-4 rounded-lg border cursor-pointer transition-all",
            selectedAlert?.id === alert.id 
              ? "border-primary bg-primary/5" 
              : "border-border/50 hover:border-border",
            alert.severity === 'high' && "border-l-4 border-l-destructive",
            alert.severity === 'medium' && "border-l-4 border-l-warning"
          )}
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <AlertTriangle className={cn(
                  "w-4 h-4",
                  alert.severity === 'high' && "text-destructive",
                  alert.severity === 'medium' && "text-warning"
                )} />
                <span className="font-medium">{alert.title}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Monitor className="w-3 h-3" />
                  {alert.device}
                </span>
                <span className="flex items-center gap-1">
                  <User className="w-3 h-3" />
                  {alert.user}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {alert.time}
                </span>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={cn(
                "px-2 py-0.5 rounded text-xs font-medium uppercase",
                alert.status === 'new' && "bg-primary/20 text-primary",
                alert.status === 'in_progress' && "bg-warning/20 text-warning",
                alert.status === 'resolved' && "bg-success/20 text-success"
              )}>
                {alert.status.replace('_', ' ')}
              </span>
              {alert.mitreTechnique && (
                <span className="text-xs font-mono text-muted-foreground">
                  {alert.mitreTechnique}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Device Timeline View
const DeviceTimelineView: React.FC<{
  events: typeof timelineEvents;
  currentIndex: number;
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
}> = ({ events, currentIndex, isPlaying, onPlay, onPause }) => {
  const getEventIcon = (type: string) => {
    switch (type) {
      case 'process': return Terminal;
      case 'network': return Globe;
      case 'file': return FileCode;
      case 'registry': return Lock;
      default: return Activity;
    }
  };

  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold">Device timeline</h2>
          <p className="text-sm text-muted-foreground">WORKSTATION-015 • john.doe</p>
        </div>
        <Button 
          size="sm" 
          variant="outline" 
          onClick={isPlaying ? onPause : onPlay}
          className="gap-2"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isPlaying ? 'Pause' : 'Replay Attack'}
        </Button>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border/50" />

        <div className="space-y-4">
          {events.map((event, index) => {
            const Icon = getEventIcon(event.type);
            const isActive = index <= currentIndex;
            const isCurrent = index === currentIndex;

            return (
              <div 
                key={index}
                className={cn(
                  "relative flex items-start gap-4 transition-all duration-500",
                  isActive ? "opacity-100" : "opacity-30"
                )}
              >
                {/* Timeline dot */}
                <div className={cn(
                  "relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all",
                  event.severity === 'high' && isActive && "bg-destructive/20 text-destructive",
                  event.severity === 'medium' && isActive && "bg-warning/20 text-warning",
                  event.severity === 'low' && isActive && "bg-primary/20 text-primary",
                  !isActive && "bg-secondary text-muted-foreground",
                  isCurrent && "ring-2 ring-primary ring-offset-2 ring-offset-background animate-pulse"
                )}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Event content */}
                <div className={cn(
                  "flex-1 p-3 rounded-lg border transition-all",
                  isCurrent && "border-primary bg-primary/5",
                  !isCurrent && "border-border/50"
                )}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs text-muted-foreground">{event.time}</span>
                    <span className={cn(
                      "text-xs font-medium uppercase",
                      event.severity === 'high' && "text-destructive",
                      event.severity === 'medium' && "text-warning",
                      event.severity === 'low' && "text-muted-foreground"
                    )}>
                      {event.severity}
                    </span>
                  </div>
                  <div className="font-medium text-sm">{event.action}</div>
                  <div className="font-mono text-xs text-muted-foreground mt-1 truncate">
                    {event.details}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Alert Detail Panel
const AlertDetailPanel: React.FC<{
  alert: Alert;
  onClose: () => void;
  onAction?: (action: string, data: unknown) => void;
}> = ({ alert, onClose, onAction }) => (
  <div className="w-80 border-l border-border/50 bg-secondary/10 p-4 overflow-y-auto">
    <div className="flex items-center justify-between mb-4">
      <h3 className="font-semibold">Alert Details</h3>
      <Button variant="ghost" size="sm" onClick={onClose}>×</Button>
    </div>

    <div className="space-y-4">
      <div>
        <div className={cn(
          "inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium uppercase mb-2",
          alert.severity === 'high' && "bg-destructive/20 text-destructive",
          alert.severity === 'medium' && "bg-warning/20 text-warning"
        )}>
          <AlertTriangle className="w-3 h-3" />
          {alert.severity} Severity
        </div>
        <h4 className="font-medium">{alert.title}</h4>
        <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="p-2 rounded bg-secondary/30">
          <div className="text-xs text-muted-foreground">Device</div>
          <div className="font-medium flex items-center gap-1">
            <Laptop className="w-3 h-3" />
            {alert.device}
          </div>
        </div>
        <div className="p-2 rounded bg-secondary/30">
          <div className="text-xs text-muted-foreground">User</div>
          <div className="font-medium flex items-center gap-1">
            <User className="w-3 h-3" />
            {alert.user}
          </div>
        </div>
      </div>

      {alert.mitreTechnique && (
        <div className="p-3 rounded-lg border border-primary/30 bg-primary/5">
          <div className="text-xs text-muted-foreground mb-1">MITRE ATT&CK</div>
          <div className="font-mono text-sm">
            <span className="text-primary">{alert.mitreTechnique}</span>
            <span className="text-muted-foreground ml-2">{alert.mitreTactic}</span>
          </div>
        </div>
      )}

      <div className="space-y-2 pt-2 border-t border-border/50">
        <Button 
          size="sm" 
          className="w-full gap-2"
          onClick={() => onAction?.('investigate', alert)}
        >
          <Eye className="w-4 h-4" />
          Open Investigation
        </Button>
        <Button 
          size="sm" 
          variant="outline" 
          className="w-full gap-2"
          onClick={() => onAction?.('isolate-device', alert)}
        >
          <Lock className="w-4 h-4" />
          Isolate Device
        </Button>
        <Button 
          size="sm" 
          variant="outline" 
          className="w-full gap-2 text-destructive hover:text-destructive"
          onClick={() => onAction?.('run-scan', alert)}
        >
          <Shield className="w-4 h-4" />
          Run Full Scan
        </Button>
      </div>
    </div>
  </div>
);

export default DefenderSimulator;
