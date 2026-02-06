import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SimulationProvider } from "./simulation/state/SimulationContext";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";

// Public pages (auth flow)
import SignIn from "./pages/SignIn";
import Register from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";
import VerifyMobile from "./pages/VerifyMobile";
import VisitorFeedback from "./pages/VisitorFeedback";
import InvitePending from "./pages/InvitePending";
import Demo from "./pages/Demo";

// Protected pages (full access)
import Dashboard from "./pages/Dashboard";
import Curriculum from "./pages/Curriculum";
import ModuleDetail from "./pages/ModuleDetail";
import CyberRange from "./pages/CyberRange";
import Labs from "./pages/Labs";
import Assessment from "./pages/Assessment";

// Admin pages
import AdminPanel from "./pages/AdminPanel";

// Error pages
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <SimulationProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Redirect root to sign in */}
            <Route path="/" element={<Navigate to="/signin" replace />} />
            
            {/* Public Auth Routes */}
            <Route path="/signin" element={<SignIn />} />
            <Route path="/login" element={<Navigate to="/signin" replace />} />
            <Route path="/register" element={<Register />} />
            
            {/* Verification Flow Routes (require auth but not full verification) */}
            <Route path="/verify-email" element={
              <ProtectedRoute><VerifyEmail /></ProtectedRoute>
            } />
            <Route path="/verify-mobile" element={
              <ProtectedRoute><VerifyMobile /></ProtectedRoute>
            } />
            <Route path="/visitor-feedback" element={
              <ProtectedRoute><VisitorFeedback /></ProtectedRoute>
            } />
            
            {/* Demo Route (verified users, no full access yet) */}
            <Route path="/demo" element={
              <ProtectedRoute allowDemo><Demo /></ProtectedRoute>
            } />
            
            {/* Invite Pending (demo expired, awaiting invitation) */}
            <Route path="/invite-pending" element={
              <ProtectedRoute><InvitePending /></ProtectedRoute>
            } />
            
            {/* Full Access Routes (require invitation acceptance) */}
            <Route path="/dashboard" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />
            {/* Curriculum browsing - viewable without feedback/invitation */}
            <Route path="/curriculum" element={
              <ProtectedRoute><Curriculum /></ProtectedRoute>
            } />
            <Route path="/modules/:id" element={
              <ProtectedRoute><ModuleDetail /></ProtectedRoute>
            } />
            
            {/* Demo/Lab access - requires feedback first */}
            <Route path="/cyber-range" element={
              <ProtectedRoute allowDemo><CyberRange /></ProtectedRoute>
            } />
            <Route path="/labs" element={
              <ProtectedRoute allowDemo><Labs /></ProtectedRoute>
            } />
            
            {/* Assessment - requires full access (invitation) */}
            <Route path="/assessment" element={
              <ProtectedRoute requireFullAccess><Assessment /></ProtectedRoute>
            } />
            
            {/* Admin Only Routes */}
            <Route path="/admin" element={
              <ProtectedRoute requireAdmin><AdminPanel /></ProtectedRoute>
            } />
            
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </SimulationProvider>
  </QueryClientProvider>
);

export default App;
