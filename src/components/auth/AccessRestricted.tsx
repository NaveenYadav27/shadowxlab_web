// Access Restricted — shown when a user navigates to unassigned content
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export const AccessRestricted = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="text-center p-8 max-w-md">
      <div className="w-16 h-16 rounded-full bg-destructive/10 border border-destructive/30 flex items-center justify-center mx-auto mb-6">
        <Shield className="w-8 h-8 text-destructive" />
      </div>
      <h1 className="text-2xl font-bold text-foreground mb-3">Access Restricted</h1>
      <p className="text-muted-foreground text-sm mb-6">
        You do not have access to this page. If you believe this is an error, contact your administrator.
      </p>
      <div className="flex gap-3 justify-center">
        <Link to="/dashboard">
          <Button variant="default" size="sm">Go to Dashboard</Button>
        </Link>
        <a href="mailto:support@shadowxlab.com">
          <Button variant="outline" size="sm">Contact Support</Button>
        </a>
      </div>
    </div>
  </div>
);
