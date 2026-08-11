import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/hooks/useTheme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SimulationProvider } from "./simulation/state/SimulationContext";
import { SOCEnvironmentProvider } from "./simulation/soc/SOCEnvironment";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import { PageGuard } from "./components/auth/PageGuard";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { SOCMentorPanel } from "./components/mentor/SOCMentorPanel";
import { TeachingWindow } from "./components/mentor/TeachingWindow";
import { PageTracker } from "./components/tracking/PageTracker";

// ─── Public pages (no auth) ───
import Index from "./pages/Index";
import About from "./pages/About";
import Bootcamp from "./pages/Bootcamp";
import Demo from "./pages/Demo";
import Contact from "./pages/Contact";
import Enterprise from "./pages/Enterprise";
import Academic from "./pages/Academic";
import PlatformOverview from "./pages/PlatformOverview";
import FreeIntro from "./pages/FreeIntro";
import FreeLinuxLab from "./pages/FreeLinuxLab";
import LiveLabs from "./pages/LiveLabs";
import Mentor from "./pages/Mentor";
import Reviews from "./pages/Reviews";
import SOCAnalystTraining from "./pages/SOCAnalystTraining";
import CybersecurityLabs from "./pages/CybersecurityLabs";
import IncidentResponseTraining from "./pages/IncidentResponseTraining";
import GRCComplianceTraining from "./pages/GRCComplianceTraining";
import CybersecurityCareerRoadmap from "./pages/CybersecurityCareerRoadmap";
import CybersecurityRoadmap from "./pages/CybersecurityRoadmap";
import LessonViewer from "./pages/LessonViewer";
import WhyShadowXLab from "./pages/WhyShadowXLab";
import SOCCurriculumViewer from "./pages/SOCCurriculumViewer";
import InterviewEcology from "./pages/InterviewEcology";
import Terms from "./pages/Terms";
import SIEM from "./pages/SIEM";

// ─── Auth pages (public) ───
import SignIn from "./pages/SignIn";
import Register from "./pages/Register";
import SetPassword from "./pages/SetPassword";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyEmail from "./pages/VerifyEmail";
import AuthError from "./pages/AuthError";

// ─── Authenticated pages (login required) ───
import Dashboard from "./pages/Dashboard";
import Curriculum from "./pages/Curriculum";
import Profile from "./pages/Profile";
import Support from "./pages/Support";

// ─── Approved pages (login + approved status) ───
import ModuleDetail from "./pages/ModuleDetail";
import CCNAModuleDetail from "./pages/CCNAModuleDetail";
import ITSMModuleDetail from "./pages/ITSMModuleDetail";
import MSECModuleDetail from "./pages/MSECModuleDetail";
import LinuxModuleDetail from "./pages/LinuxModuleDetail";
import { BlockchainModuleDetail, CEHModuleDetail, CyberOpsModuleDetail, EOpsModuleDetail } from "./pages/GenericModuleDetail";
import CyberRange from "./pages/CyberRange";
import Labs from "./pages/Labs";
import Assessment from "./pages/Assessment";
import CyberOPS from "./pages/CyberOPS";
import SOCTools from "./pages/SOCTools";
import ToolExplorer from "./pages/ToolExplorer";
import EnterpriseSim from "./pages/EnterpriseSim";
import EnterpriseOps from "./pages/EnterpriseOps";
import MentorGuide from "./pages/MentorGuide";
import ToolModules from "./pages/ToolModules";
import WallMode from "./pages/WallMode";
import SimulatorPopout from "./pages/SimulatorPopout";
import KBAlignmentTool from "./pages/KBAlignmentTool";
import AstraNovaCompany from "./pages/AstraNovaCompany";
import AstraNovaSOC from "./pages/AstraNovaSOC";
import AstraNovaNetwork from "./pages/AstraNovaNetwork";
import AstraNovaPolices from "./pages/AstraNovaPolices";
import UniversityProgram from "./pages/UniversityProgram";
import University from "./pages/University";
import UniversityAstraNova from "./pages/UniversityAstraNova";
import UniversityLMS from "./pages/UniversityLMS";
import UniversitySemester from "./pages/UniversitySemester";
import AdminUniversityAssignment from "./pages/AdminUniversityAssignment";

// ─── Admin pages ───
import AdminPanel from "./pages/AdminPanel";
import AdminLeadDashboard from "./pages/AdminLeadDashboard";
import AdminAIMentor from "./pages/AdminAIMentor";
import CourseTOCPage from "./pages/CourseTOCPage";

// ─── Portal (role-isolated) ───
import { PortalShell } from "./portal/PortalShell";

// ─── Error / fallback ───
import NotFound from "./pages/NotFound";
import SOCEnvironmentModule1 from "./pages/SOCEnvironmentModule1";
import SOCEnvironmentModule2 from "./pages/SOCEnvironmentModule2";
import SOCEnvironmentModule3 from "./pages/SOCEnvironmentModule3";
import SOCEnvironmentModule4 from "./pages/SOCEnvironmentModule4";
import SOCEnvironmentModule5 from "./pages/SOCEnvironmentModule5";
import SOCEnvironmentModule6 from "./pages/SOCEnvironmentModule6";
import SOCEnvironmentGeneric from "./pages/SOCEnvironmentGeneric";
const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <ThemeProvider>
    <QueryClientProvider client={queryClient}>
      <SimulationProvider>
        <SOCEnvironmentProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                {/* ══════ PUBLIC ROUTES ══════ */}
                <Route path="/" element={<Index />} />
                <Route path="/about" element={<About />} />
                <Route path="/bootcamp" element={<Bootcamp />} />
                <Route path="/demo" element={<Demo />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/enterprise" element={<Enterprise />} />
                <Route path="/academic" element={<Academic />} />
                <Route path="/platform-overview" element={<PlatformOverview />} />
                <Route path="/free-intro" element={<FreeIntro />} />
                <Route path="/free-lab" element={<FreeLinuxLab />} />
                <Route path="/live-labs" element={<LiveLabs />} />
                <Route path="/mentor" element={<Mentor />} />
                <Route path="/reviews" element={<Reviews />} />
                <Route path="/soc-analyst-training" element={<SOCAnalystTraining />} />
                <Route path="/cybersecurity-labs" element={<CybersecurityLabs />} />
                <Route path="/incident-response-training" element={<IncidentResponseTraining />} />
                <Route path="/grc-compliance-training" element={<GRCComplianceTraining />} />
                <Route path="/roadmap" element={<CybersecurityRoadmap />} />
                <Route path="/cybersecurity-roadmap" element={<CybersecurityRoadmap />} />
                <Route path="/cybersecurity-career-roadmap" element={<CybersecurityCareerRoadmap />} />
                <Route path="/lesson/:code" element={<LessonViewer />} />
                <Route path="/why-shadowxlab" element={<WhyShadowXLab />} />
                <Route path="/soc-curriculum" element={<SOCCurriculumViewer />} />
                <Route path="/interview-ecology" element={<InterviewEcology />} />
                <Route path="/terms" element={<Terms />} />
                <Route path="/terms-of-service" element={<Terms />} />
                <Route path="/siem" element={<SIEM />} />

                {/* ══════ AUTH ROUTES (public) ══════ */}
                <Route path="/signin" element={<SignIn />} />
                <Route path="/login" element={<SignIn />} />
                <Route path="/register" element={<Register />} />
                <Route path="/set-password" element={<SetPassword />} />
                <Route path="/reset-password" element={<SetPassword />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/verify-email" element={<VerifyEmail />} />
                <Route path="/auth-error" element={<AuthError />} />
                <Route path="/simulator-popout" element={<SimulatorPopout />} />

                {/* ══════ AUTHENTICATED ROUTES (login required, any status) ══════ */}
                <Route path="/dashboard" element={
                  <ProtectedRoute><PageGuard pageKey="dashboard"><ErrorBoundary><Dashboard /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/curriculum" element={
                  <PageGuard pageKey="curriculum"><ErrorBoundary><Curriculum /></ErrorBoundary></PageGuard>
                } />
                <Route path="/course-toc" element={
                  <ProtectedRoute><ErrorBoundary><CourseTOCPage /></ErrorBoundary></ProtectedRoute>
                } />
                <Route path="/profile" element={
                  <ProtectedRoute><PageGuard pageKey="profile"><ErrorBoundary><Profile /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/support" element={
                  <ProtectedRoute><PageGuard pageKey="support"><ErrorBoundary><Support /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />

                {/* ══════ APPROVED ROUTES (login + approved status + page access) ══════ */}
                <Route path="/modules/:id" element={
                  <ProtectedRoute requireApproved><PageGuard><ErrorBoundary><ModuleDetail /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/ccna/modules/:id" element={
                  <ProtectedRoute requireApproved><PageGuard><ErrorBoundary><CCNAModuleDetail /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/itsm/modules/:id" element={
                  <ProtectedRoute requireApproved><PageGuard><ErrorBoundary><ITSMModuleDetail /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/msec/modules/:id" element={
                  <ProtectedRoute requireApproved><PageGuard><ErrorBoundary><MSECModuleDetail /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/linux/modules/:id" element={
                  <ProtectedRoute requireApproved><PageGuard><ErrorBoundary><LinuxModuleDetail /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/blockchain/modules/:id" element={
                  <ProtectedRoute requireApproved><PageGuard><ErrorBoundary><BlockchainModuleDetail /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/ceh/modules/:id" element={
                  <ProtectedRoute requireApproved><PageGuard><ErrorBoundary><CEHModuleDetail /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/cyberops/modules/:id" element={
                  <ProtectedRoute requireApproved><PageGuard><ErrorBoundary><CyberOpsModuleDetail /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/eops/modules/:id" element={
                  <ProtectedRoute requireApproved><PageGuard><ErrorBoundary><EOpsModuleDetail /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/cyber-range" element={
                  <ProtectedRoute requireApproved><PageGuard pageKey="cyber-range"><ErrorBoundary><CyberRange /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/labs" element={
                  <ProtectedRoute requireApproved><PageGuard pageKey="live-labs"><ErrorBoundary><Labs /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/assessment" element={
                  <ProtectedRoute requireApproved><PageGuard pageKey="assessment"><ErrorBoundary><Assessment /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/cyberops" element={
                  <ProtectedRoute requireApproved><PageGuard pageKey="cyberops"><ErrorBoundary><CyberOPS /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/soc-tools" element={
                  <ProtectedRoute requireApproved><PageGuard pageKey="soc-tools"><ErrorBoundary><SOCTools /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/tool-explorer" element={
                  <ProtectedRoute requireApproved><PageGuard pageKey="tool-explorer"><ErrorBoundary><ToolExplorer /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/enterprise-sim" element={
                  <ProtectedRoute requireApproved><PageGuard pageKey="enterprise-sim"><ErrorBoundary><EnterpriseSim /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/enterprise-ops" element={
                  <ErrorBoundary><EnterpriseOps /></ErrorBoundary>
                } />
                <Route path="/mentor-guide" element={
                  <ProtectedRoute requireApproved><ErrorBoundary><MentorGuide /></ErrorBoundary></ProtectedRoute>
                } />
                <Route path="/tool-modules" element={
                  <ProtectedRoute requireApproved><PageGuard pageKey="tool-modules"><ErrorBoundary><ToolModules /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/wall" element={
                  <ProtectedRoute requireApproved><WallMode /></ProtectedRoute>
                } />

                {/* ══════ ASTRANOVA SIMULATOR ══════ */}
                <Route path="/astranova" element={<PageGuard pageKey="astranova-company"><ErrorBoundary><AstraNovaCompany /></ErrorBoundary></PageGuard>} />
                <Route path="/astranova/soc" element={<PageGuard pageKey="astranova-soc"><ErrorBoundary><AstraNovaSOC /></ErrorBoundary></PageGuard>} />
                <Route path="/astranova/network" element={<PageGuard pageKey="astranova-network"><ErrorBoundary><AstraNovaNetwork /></ErrorBoundary></PageGuard>} />
                <Route path="/astranova/policies" element={<ErrorBoundary><AstraNovaPolices /></ErrorBoundary>} />
                <Route path="/university-program" element={<ErrorBoundary><UniversityProgram /></ErrorBoundary>} />
                <Route path="/university" element={
                  <ProtectedRoute requireApproved><PageGuard pageKey="university"><ErrorBoundary><University /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/university/astranova" element={
                  <ProtectedRoute requireApproved><PageGuard pageKey="university-astranova"><ErrorBoundary><UniversityAstraNova /></ErrorBoundary></PageGuard></ProtectedRoute>
                } />
                <Route path="/university/lms" element={
                  <ProtectedRoute requireApproved><ErrorBoundary><UniversityLMS /></ErrorBoundary></ProtectedRoute>
                } />
                <Route path="/university/semester" element={
                  <ProtectedRoute requireApproved><ErrorBoundary><UniversitySemester /></ErrorBoundary></ProtectedRoute>
                } />

                {/* ══════ ADMIN ROUTES ══════ */}
                <Route path="/admin" element={
                  <ProtectedRoute requireAdmin><ErrorBoundary><AdminPanel /></ErrorBoundary></ProtectedRoute>
                } />
                <Route path="/admin/university-course-assignment" element={
                  <ProtectedRoute requireAdmin><ErrorBoundary><AdminUniversityAssignment /></ErrorBoundary></ProtectedRoute>
                } />
                <Route path="/admin/leads" element={
                  <ProtectedRoute requireAdmin><ErrorBoundary><AdminLeadDashboard /></ErrorBoundary></ProtectedRoute>
                } />
                <Route path="/admin/ai-mentor" element={
                  <ProtectedRoute requireAdmin><ErrorBoundary><AdminAIMentor /></ErrorBoundary></ProtectedRoute>
                } />
                <Route path="/kb-alignment" element={
                  <ProtectedRoute requireAdmin><ErrorBoundary><KBAlignmentTool /></ErrorBoundary></ProtectedRoute>
                } />

                {/* ══════ PORTALS (admin/root) ══════ */}
                <Route path="/portal/l1/*" element={<PortalShell requiredRole="soc_l1" />} />
                <Route path="/portal/l2/*" element={<PortalShell requiredRole="soc_l2" />} />
                <Route path="/portal/l3/*" element={<PortalShell requiredRole="soc_l3" />} />

                {/* ══════ SOC ENVIRONMENT (Module-level training) ══════ */}
                <Route path="/soc-environment/module-1" element={<ProtectedRoute requireApproved><ErrorBoundary><SOCEnvironmentModule1 /></ErrorBoundary></ProtectedRoute>} />
                <Route path="/soc-environment/module-2" element={<ProtectedRoute requireApproved><ErrorBoundary><SOCEnvironmentModule2 /></ErrorBoundary></ProtectedRoute>} />
                <Route path="/soc-environment/module-3" element={<ProtectedRoute requireApproved><ErrorBoundary><SOCEnvironmentModule3 /></ErrorBoundary></ProtectedRoute>} />
                <Route path="/soc-environment/module-4" element={<ProtectedRoute requireApproved><ErrorBoundary><SOCEnvironmentModule4 /></ErrorBoundary></ProtectedRoute>} />
                <Route path="/soc-environment/module-5" element={<ProtectedRoute requireApproved><ErrorBoundary><SOCEnvironmentModule5 /></ErrorBoundary></ProtectedRoute>} />
                <Route path="/soc-environment/module-6" element={<ProtectedRoute requireApproved><ErrorBoundary><SOCEnvironmentModule6 /></ErrorBoundary></ProtectedRoute>} />
                <Route path="/soc-environment/module/:id" element={<ProtectedRoute requireApproved><ErrorBoundary><SOCEnvironmentGeneric /></ErrorBoundary></ProtectedRoute>} />

                {/* Catch-all */}
                <Route path="*" element={<NotFound />} />
              </Routes>
              <PageTracker />
              <SOCMentorPanel />
              <TeachingWindow />
            </BrowserRouter>
          </TooltipProvider>
        </SOCEnvironmentProvider>
      </SimulationProvider>
    </QueryClientProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

export default App;
