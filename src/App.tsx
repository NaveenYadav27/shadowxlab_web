import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SimulationProvider } from "./simulation/state/SimulationContext";
import Index from "./pages/Index";
import Curriculum from "./pages/Curriculum";
import ModuleDetail from "./pages/ModuleDetail";
import CyberRange from "./pages/CyberRange";
import About from "./pages/About";
import Assessment from "./pages/Assessment";
import Dashboard from "./pages/Dashboard";
import Labs from "./pages/Labs";
import Login from "./pages/Login";
import AdminPanel from "./pages/AdminPanel";
import Reviews from "./pages/Reviews";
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
            <Route path="/" element={<Index />} />
            <Route path="/curriculum" element={<Curriculum />} />
            <Route path="/modules/:id" element={<ModuleDetail />} />
            <Route path="/cyber-range" element={<CyberRange />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/about" element={<About />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="*" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </SimulationProvider>
  </QueryClientProvider>
);

export default App;
