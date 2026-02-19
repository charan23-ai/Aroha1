import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";

// Components
import { BottomNav } from "@/components/BottomNav";

// Pages
import Landing from "@/pages/Landing";
import Dashboard from "@/pages/Dashboard";
import Quiz from "@/pages/Quiz";
import Journal from "@/pages/Journal";
import Community from "@/pages/Community";
import Challenges from "@/pages/Challenges";
import Therapists from "@/pages/Therapists";
import NotFound from "@/pages/not-found";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, isLoading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      // Avoid redirecting if we are already on the landing page
      if (window.location.pathname !== "/") {
        window.location.href = "/api/login";
      }
    }
  }, [user, isLoading]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) return null;

  return <Component />;
}

function Router() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Switch>
        <Route path="/" component={Landing} />
        
        {/* Protected Routes */}
        <Route path="/dashboard">
          <ProtectedRoute component={Dashboard} />
        </Route>
        <Route path="/quiz">
          <ProtectedRoute component={Quiz} />
        </Route>
        <Route path="/journal">
          <ProtectedRoute component={Journal} />
        </Route>
        <Route path="/community">
          <ProtectedRoute component={Community} />
        </Route>
        <Route path="/challenges">
          <ProtectedRoute component={Challenges} />
        </Route>
        <Route path="/therapists">
          <ProtectedRoute component={Therapists} />
        </Route>

        <Route component={NotFound} />
      </Switch>
      <BottomNav />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Router />
    </QueryClientProvider>
  );
}

export default App;
