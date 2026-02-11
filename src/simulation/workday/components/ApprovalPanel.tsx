// SHADOWXLAB - Approval Panel for Workday Simulator

import React from 'react';
import { cn } from '@/lib/utils';
import { ApprovalRequest } from '../types';
import { ClipboardCheck, CheckCircle2, XCircle, Search, Flag } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ApprovalPanelProps {
  approvals: ApprovalRequest[];
  selectedId: string | null;
  detectedAnomalies: string[];
  onApprovalAction: (approvalId: string, action: 'approve' | 'reject' | 'investigate') => void;
}

export const ApprovalPanel: React.FC<ApprovalPanelProps> = ({ approvals, selectedId, detectedAnomalies, onApprovalAction }) => {
  const selectedApproval = approvals.find(a => a.id === selectedId);

  if (approvals.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground text-sm p-8">
        <div className="text-center">
          <ClipboardCheck className="w-8 h-8 mx-auto mb-3 opacity-40" />
          <p>No pending approvals.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full">
      {/* Approval list */}
      <div className={cn("border-r border-border/50 overflow-y-auto", selectedApproval ? "w-1/3" : "w-full")}>
        {approvals.map(approval => (
          <button
            key={approval.id}
            onClick={() => onApprovalAction(approval.id, 'investigate')}
            className={cn(
              "w-full text-left px-4 py-3 border-b border-border/30 transition-colors",
              selectedId === approval.id ? "bg-primary/10" : "hover:bg-secondary/30",
              detectedAnomalies.includes(approval.id) && "border-l-2 border-l-warning"
            )}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs text-muted-foreground">{approval.id}</span>
              <span className={cn(
                "text-xs px-1.5 py-0.5 rounded capitalize",
                approval.status === 'pending' ? 'bg-yellow-500/10 text-yellow-400' :
                approval.status === 'approved' ? 'bg-green-500/10 text-green-400' :
                'bg-red-500/10 text-red-400'
              )}>
                {approval.status}
              </span>
            </div>
            <div className="text-sm truncate font-medium">{approval.title}</div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-muted-foreground">{approval.department}</span>
              {approval.amount && (
                <span className="text-xs font-mono">₹{approval.amount.toLocaleString('en-IN')}</span>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Approval detail */}
      {selectedApproval && (
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-sm text-muted-foreground">{selectedApproval.id}</span>
              <span className="text-xs px-2 py-0.5 rounded bg-secondary/30 capitalize">
                {selectedApproval.type.replace('_', ' ')}
              </span>
            </div>
            <h3 className="font-semibold text-lg">{selectedApproval.title}</h3>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-sm">
              <span className="text-muted-foreground">Requested by:</span>
              <span className="ml-2">{selectedApproval.requestedBy}</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Department:</span>
              <span className="ml-2">{selectedApproval.department}</span>
            </div>
            {selectedApproval.amount && (
              <div className="text-sm col-span-2">
                <span className="text-muted-foreground">Amount:</span>
                <span className="ml-2 font-mono font-semibold text-lg">
                  ₹{selectedApproval.amount.toLocaleString('en-IN')}
                </span>
              </div>
            )}
          </div>

          <div className="mb-6">
            <h4 className="text-sm font-medium mb-2">Description</h4>
            <p className="text-sm text-muted-foreground">{selectedApproval.description}</p>
          </div>

          {/* Anomaly hint for flagged approvals */}
          {selectedApproval.isAnomalous && detectedAnomalies.includes(selectedApproval.id) && selectedApproval.anomalyDetails && (
            <div className="p-3 rounded-lg bg-warning/5 border border-warning/20 mb-6">
              <div className="flex items-center gap-2 text-sm font-medium text-warning mb-1">
                <Flag className="w-4 h-4" />
                Anomaly Detected
              </div>
              <p className="text-xs text-warning/80">{selectedApproval.anomalyDetails}</p>
            </div>
          )}

          {selectedApproval.status === 'pending' && (
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onApprovalAction(selectedApproval.id, 'reject')}
                className="border-red-500/30 text-red-400 hover:bg-red-500/10"
              >
                <XCircle className="w-4 h-4 mr-1.5" />
                Reject
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onApprovalAction(selectedApproval.id, 'investigate')}
                className="border-border/50"
              >
                <Search className="w-4 h-4 mr-1.5" />
                Investigate
              </Button>
              <Button
                size="sm"
                onClick={() => onApprovalAction(selectedApproval.id, 'approve')}
                className="bg-green-600 hover:bg-green-700"
              >
                <CheckCircle2 className="w-4 h-4 mr-1.5" />
                Approve
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
