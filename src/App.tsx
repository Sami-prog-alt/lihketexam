import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ExamList from "./pages/ExamList";
import ExamDetails from "./pages/ExamDetails";
import ExamAttempt from "./pages/ExamAttempt";
import ExamSummary from "./pages/ExamSummary";
import ExamResult from "./pages/ExamResult";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/exams/:category" element={<ExamList />} />
          <Route path="/exam/:examId/details" element={<ExamDetails />} />
          <Route path="/exam/:examId/attempt" element={<ExamAttempt />} />
          <Route path="/exam/:examId/summary" element={<ExamSummary />} />
          <Route path="/exam/:examId/result" element={<ExamResult />} />
          <Route path="/my-exams" element={<Dashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
