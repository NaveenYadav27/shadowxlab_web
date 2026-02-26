import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SimulationProvider } from "./simulation/state/SimulationContext";
import { SOCEnvironmentProvider } from "./simulation/soc/SOCEnvironment";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { ErrorBoundary } from "./components/ErrorBoundary";

// Public pages
import Index from "./pages/Index";
import About from "./pages/About";
import Mentor from "./pages/Mentor";
import Reviews from "./pages/Reviews";
import SOCAnalystTraining from "./pages/SOCAnalystTraining";
import CybersecurityLabs from "./pages/CybersecurityLabs";
import Bootcamp from "./pages/Bootcamp";
import FreeIntro from "./pages/FreeIntro";
import FreeLinuxLab from "./pages/FreeLinuxLab";
import LiveLabs from "./pages/LiveLabs";
import IncidentResponseTraining from "./pages/IncidentResponseTraining";
import GRCComplianceTraining from "./pages/GRCComplianceTraining";
import CybersecurityCareerRoadmap from "./pages/CybersecurityCareerRoadmap";
import WhyShadowXLab from "./pages/WhyShadowXLab";
import Enterprise from "./pages/Enterprise";
import Academic from "./pages/Academic";
import Contact from "./pages/Contact";
import PlatformOverview from "./pages/PlatformOverview";

// Auth pages
import SignIn from "./pages/SignIn";
import Register from "./pages/Register";
import SetPassword from "./pages/SetPassword";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyEmail from "./pages/VerifyEmail";
import VisitorFeedback from "./pages/VisitorFeedback";
import InvitePending from "./pages/InvitePending";
import Demo from "./pages/Demo";
import DemoRegister from "./pages/DemoRegister";
import DemoLab from "./pages/DemoLab";
import SOCTools from "./pages/SOCTools";

// Protected pages (full access)
import Dashboard from "./pages/Dashboard";
import Curriculum from "./pages/Curriculum";
import ModuleDetail from "./pages/ModuleDetail";
import CCNAModuleDetail from "./pages/CCNAModuleDetail";
import ITSMModuleDetail from "./pages/ITSMModuleDetail";
import MSECModuleDetail from "./pages/MSECModuleDetail";
import LinuxModuleDetail from "./pages/LinuxModuleDetail";
import CyberRange from "./pages/CyberRange";
import Labs from "./pages/Labs";
import Assessment from "./pages/Assessment";
import Profile from "./pages/Profile";

// Admin pages
import AdminPanel from "./pages/AdminPanel";
import ToolExplorer from "./pages/ToolExplorer";
import EnterpriseSim from "./pages/EnterpriseSim";
import Support from "./pages/Support";
import CyberOPS from "./pages/CyberOPS";
import WallMode from "./pages/WallMode";
import MentorGuide from "./pages/MentorGuide";
import ToolModules from "./pages/ToolModules";
import KBAlignmentTool from "./pages/KBAlignmentTool";
import SOCCurriculumViewer from "./pages/SOCCurriculumViewer";

// Pending approval
import PendingApproval from "./pages/PendingApproval";

// Portal (role-isolated)
import { PortalShell } from "./portal/PortalShell";

// Error pages
import NotFound from "./pages/NotFound";
import AuthError from "./pages/AuthError";

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <SimulationProvider>
        <SOCEnvironmentProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public Homepage */}
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/mentor" element={<Mentor />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/soc-analyst-training" element={<SOCAnalystTraining />} />
              <Route path="/cybersecurity-labs" element={<CybersecurityLabs />} />
              <Route path="/incident-response-training" element={<IncidentResponseTraining />} />
              <Route path="/grc-compliance-training" element={<GRCComplianceTraining />} />
              <Route path="/cybersecurity-career-roadmap" element={<CybersecurityCareerRoadmap />} />
              <Route path="/why-shadowxlab" element={<WhyShadowXLab />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/bootcamp" element={<Bootcamp />} />
              <Route path="/free-intro" element={<FreeIntro />} />
              <Route path="/free-lab" element={<FreeLinuxLab />} />
              <Route path="/live-labs" element={<LiveLabs />} />
              <Route path="/enterprise" element={<Enterprise />} />
              <Route path="/academic" element={<Academic />} />
              <Route path="/platform-overview" element={<PlatformOverview />} />
              <Route path="/soc-curriculum" element={<SOCCurriculumViewer />} />
              {/* Public Auth Routes */}
              <Route path="/signin" element={<SignIn />} />
              <Route path="/login" element={<SignIn />} />
              <Route path="/register" element={<Register />} />
              <Route path="/demo-register" element={<DemoRegister />} />
              <Route path="/set-password" element={<SetPassword />} />
              <Route path="/reset-password" element={<SetPassword />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/auth-error" element={<AuthError />} />
              
              {/* Verification Flow Routes (require auth but not full verification) */}
              <Route path="/verify-email" element={
                <ProtectedRoute><VerifyEmail /></ProtectedRoute>
              } />
              <Route path="/visitor-feedback" element={
                <ProtectedRoute><VisitorFeedback /></ProtectedRoute>
              } />
              
              {/* Demo Routes (verified users, no full access needed) */}
              <Route path="/demo" element={
                <ProtectedRoute allowDemo><Demo /></ProtectedRoute>
              } />
              <Route path="/demo-lab" element={
                <ProtectedRoute allowDemo><DemoLab /></ProtectedRoute>
              } />

              {/* SOC Tools (always-on simulator workspace) */}
              <Route path="/soc-tools" element={
                <ProtectedRoute><SOCTools /></ProtectedRoute>
              } />
              
              {/* Invite Pending (demo expired, awaiting invitation) */}
              <Route path="/invite-pending" element={
                <ProtectedRoute><InvitePending /></ProtectedRoute>
              } />

              {/* Pending Approval (registered but not yet approved by admin) */}
              <Route path="/pending-approval" element={
                <ProtectedRoute><PendingApproval /></ProtectedRoute>
              } />
              
              {/* Full Access Routes - email verified = full access */}
              <Route path="/dashboard" element={
                <ProtectedRoute><ErrorBoundary><Dashboard /></ErrorBoundary></ProtectedRoute>
              } />
              <Route path="/curriculum" element={
                <ProtectedRoute><ErrorBoundary><Curriculum /></ErrorBoundary></ProtectedRoute>
              } />
              <Route path="/modules/:id" element={
                <ProtectedRoute><ErrorBoundary><ModuleDetail /></ErrorBoundary></ProtectedRoute>
              } />
              <Route path="/ccna/modules/:id" element={
                <ProtectedRoute><ErrorBoundary><CCNAModuleDetail /></ErrorBoundary></ProtectedRoute>
              } />
              <Route path="/itsm/modules/:id" element={
                <ProtectedRoute><ErrorBoundary><ITSMModuleDetail /></ErrorBoundary></ProtectedRoute>
              } />
              <Route path="/msec/modules/:id" element={
                <ProtectedRoute><ErrorBoundary><MSECModuleDetail /></ErrorBoundary></ProtectedRoute>
              } />
              <Route path="/linux/modules/:id" element={
                <ProtectedRoute><ErrorBoundary><LinuxModuleDetail /></ErrorBoundary></ProtectedRoute>
              } />
              <Route path="/cyber-range" element={
                <ProtectedRoute><ErrorBoundary><CyberRange /></ErrorBoundary></ProtectedRoute>
              } />
              <Route path="/labs" element={
                <ProtectedRoute><ErrorBoundary><Labs /></ErrorBoundary></ProtectedRoute>
              } />
              <Route path="/assessment" element={
                <ProtectedRoute><ErrorBoundary><Assessment /></ErrorBoundary></ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute><ErrorBoundary><Profile /></ErrorBoundary></ProtectedRoute>
              } />
              <Route path="/support" element={
                <ProtectedRoute><ErrorBoundary><Support /></ErrorBoundary></ProtectedRoute>
              } />

              {/* Tool Explorer - Standalone Simulator Workspace */}
              <Route path="/tool-explorer" element={
                <ProtectedRoute><ErrorBoundary><ToolExplorer /></ErrorBoundary></ProtectedRoute>
              } />

              {/* Enterprise Simulation - Authorized users only */}
              <Route path="/enterprise-sim" element={
                <ProtectedRoute><ErrorBoundary><EnterpriseSim /></ErrorBoundary></ProtectedRoute>
              } />

              {/* CyberOPS Command Center */}
              <Route path="/cyberops" element={
                <ProtectedRoute><ErrorBoundary><CyberOPS /></ErrorBoundary></ProtectedRoute>
              } />

              {/* Mentor's Incident Teaching Guide */}
              <Route path="/mentor-guide" element={
                <ProtectedRoute><ErrorBoundary><MentorGuide /></ErrorBoundary></ProtectedRoute>
              } />

              {/* Tool Modules — deep 5W1H + LDPIE per tool */}
              <Route path="/tool-modules" element={
                <ProtectedRoute><ErrorBoundary><ToolModules /></ErrorBoundary></ProtectedRoute>
              } />

              {/* Wall Mode — SOC command center display */}
              <Route path="/wall" element={
                <ProtectedRoute><WallMode /></ProtectedRoute>
              } />

              {/* Admin Only Routes */}
              <Route path="/admin" element={
                <ProtectedRoute requireAdmin><ErrorBoundary><AdminPanel /></ErrorBoundary></ProtectedRoute>
              } />

              {/* KB Alignment Tool — Admin only, zero-AI */}
              <Route path="/kb-alignment" element={
                <ProtectedRoute requireAdmin><ErrorBoundary><KBAlignmentTool /></ErrorBoundary></ProtectedRoute>
              } />
              
              {/* Role-Isolated Portals */}
              <Route path="/portal/l1/*" element={<PortalShell requiredRole="soc_l1" />} />
              <Route path="/portal/l2/*" element={<PortalShell requiredRole="soc_l2" />} />
              <Route path="/portal/l3/*" element={<PortalShell requiredRole="soc_l3" />} />

              {/* Catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
        </SOCEnvironmentProvider>
      </SimulationProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
