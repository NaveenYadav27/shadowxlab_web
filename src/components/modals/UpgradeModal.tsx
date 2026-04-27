// Upgrade Modal - Shown when demo users try to access locked content
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Lock, Shield, Users, Clock, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

interface UpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resourceType?: string;
  resourceName?: string;
}

export const UpgradeModal = ({ open, onOpenChange, resourceType = "content", resourceName }: UpgradeModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Lock className="w-6 h-6 text-primary" />
          </div>
          <DialogTitle className="text-center text-xl">
            {resourceName ? `"${resourceName}" is Locked` : "Content Locked"}
          </DialogTitle>
          <DialogDescription className="text-center">
            This {resourceType} is part of the SOC Analyst cohort program.
            Contact us to unlock full access.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 my-4">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Shield className="w-4 h-4 text-primary flex-shrink-0" />
            <span>19 modules with hands-on labs</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Users className="w-4 h-4 text-primary flex-shrink-0" />
            <span>Limited to 25 participants per cohort</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-primary flex-shrink-0" />
            <span>8-week intensive training program</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Link to="/contact" onClick={() => onOpenChange(false)}>
            <Button className="w-full bg-primary text-primary-foreground">
              Request Cohort Access
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Button variant="ghost" size="sm" onClick={() => onOpenChange(false)}>
            Maybe Later
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
