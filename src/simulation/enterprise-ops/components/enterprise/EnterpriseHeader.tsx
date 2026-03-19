import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEnterprise } from '@eops/context/EnterpriseContext';
import { useAuthContext } from '@eops/context/AuthContext';
import { EnvironmentSwitcher } from '@eops/components/enterprise/EnvironmentSwitcher';
import { RoleSwitcher } from '@eops/components/enterprise/RoleSwitcher';
import { UserMenu } from '@eops/components/enterprise/UserMenu';
import { AlertPanel } from '@eops/components/enterprise/AlertPanel';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Clock, RefreshCw, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import shadowxLabLogo from '@/assets/shadowxlab-logo.png';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

export function EnterpriseHeader() {
  const navigate = useNavigate();
  const { isAdmin } = useAuthContext();
  const { 
    currentEnvironment, escalationBanner, showPressureSignals, 
    grcMetrics, itsmMetrics,
    alerts, markAlertRead, markAllAlertsRead, dismissAlert,
    refreshData, dataGeneratedAt, resetPortal
  } = useEnterprise();
  const [resetting, setResetting] = useState(false);

  const handleReset = async () => {
    setResetting(true);
    resetPortal();
    setTimeout(() => setResetting(false), 500);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      {/* Pressure signals banner */}
      {showPressureSignals && (
        <div className="flex items-center gap-4 px-6 py-1.5 bg-destructive/5 border-b border-destructive/20 text-xs">
          <div className="flex items-center gap-2 text-destructive">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
            </span>
            <span className="font-semibold">Regulatory SLA at risk</span>
          </div>
          {grcMetrics.overdueItems > 0 && (
            <Badge variant="warning" className="text-[10px] px-2 py-0 h-5 font-medium">
              {grcMetrics.overdueItems} overdue items
            </Badge>
          )}
          {itsmMetrics.slasAtRisk > 2 && (
            <Badge variant="critical" className="text-[10px] px-2 py-0 h-5 font-medium">
              {itsmMetrics.slasAtRisk} SLAs at risk
            </Badge>
          )}
        </div>
      )}
      
      {/* Main header bar */}
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="flex items-center gap-2.5 hover:opacity-80 transition-opacity cursor-pointer">
            <img src={shadowxLabLogo} alt="ShadowX Lab" className="h-7 w-7 rounded object-cover" />
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {currentEnvironment === 'itsm' ? 'ServiceNow ITSM Core' : 
               currentEnvironment === 'grc' ? 'GRC Control Room' :
               currentEnvironment === 'vapt' ? 'VAPT Operations' : 'SOC Operations'}
            </span>
          </button>
          <EnvironmentSwitcher />
        </div>

        <div className="flex items-center gap-3">
          <RoleSwitcher />
          
          {/* Data freshness indicator */}
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="hidden lg:inline">Data: {formatDistanceToNow(new Date(dataGeneratedAt), { addSuffix: true })}</span>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={refreshData} title="Refresh data">
              <RefreshCw className="w-3.5 h-3.5" />
            </Button>
          </div>

          {/* Admin-only Reset Portal */}
          {isAdmin && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive" title="Reset Portal">
                  <RotateCcw className={cn("w-3.5 h-3.5", resetting && "animate-spin")} />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Reset Portal</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will reset all simulation data, alerts, roles, and environment back to defaults. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleReset} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    Reset Portal
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
          
          {/* Live Alert Panel */}
          <AlertPanel
            alerts={alerts}
            onMarkRead={markAlertRead}
            onMarkAllRead={markAllAlertsRead}
            onDismiss={dismissAlert}
          />

          <UserMenu />

          <div className="pl-3 border-l border-border flex items-center gap-3">
            <div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Organization</div>
              <div className="text-xs font-medium text-foreground">Orion Financial Services</div>
            </div>
            <Badge variant="outline" className="text-[10px] px-2 py-0 h-5 border-success/40 text-success bg-success/10">
              Bridge Active
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
}
