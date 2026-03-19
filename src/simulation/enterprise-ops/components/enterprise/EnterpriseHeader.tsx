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
      {escalationBanner && (
        <div className="escalation-banner bg-gradient-to-r from-warning to-critical text-white">
          <AlertTriangle className="w-4 h-4" />
          <span>{escalationBanner}</span>
        </div>
      )}
      
      {showPressureSignals && (
        <div className="flex items-center gap-4 px-6 py-2 bg-critical/5 border-b border-critical/20 text-sm">
          <div className="flex items-center gap-2 text-critical">
            <Clock className="w-4 h-4 animate-pulse" />
            <span className="font-medium">Regulatory SLA at risk</span>
          </div>
          {grcMetrics.overdueItems > 0 && (
            <Badge variant="critical">{grcMetrics.overdueItems} overdue items</Badge>
          )}
          {itsmMetrics.slasAtRisk > 2 && (
            <Badge variant="warning">{itsmMetrics.slasAtRisk} SLAs at risk</Badge>
          )}
        </div>
      )}
      
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-6">
          <button onClick={() => navigate('/')} className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
            <div className="h-9 w-9 rounded-lg bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">SX</div>
            <div className="flex flex-col">
              <span className="text-xs text-muted-foreground">
                {currentEnvironment === 'itsm' ? 'ServiceNow ITSM Core' : 'GRC Control Room'}
              </span>
            </div>
          </button>
          <EnvironmentSwitcher />
        </div>

        <div className="flex items-center gap-4">
          <RoleSwitcher />
          
          {/* Data freshness indicator */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Data: {formatDistanceToNow(new Date(dataGeneratedAt), { addSuffix: true })}</span>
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

          <div className="pl-4 border-l border-border">
            <div className="text-xs text-muted-foreground">Organization</div>
            <div className="text-sm font-medium text-foreground">Orion Financial Services</div>
          </div>
        </div>
      </div>
    </header>
  );
}
