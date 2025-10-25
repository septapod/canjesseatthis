import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Apple, ChefHat } from "lucide-react";
import Home from "@/pages/home";
import Recipes from "@/pages/recipes";
import NotFound from "@/pages/not-found";

function Router() {
  const [location, setLocation] = useLocation();
  
  return (
    <div className="min-h-screen">
      {/* Navigation Bar */}
      <nav className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-4 h-20">
            <Button
              data-testid="nav-food-checker"
              variant={location === "/" ? "default" : "outline"}
              size="lg"
              className="text-lg gap-2"
              onClick={() => setLocation("/")}
            >
              <Apple className="w-5 h-5" />
              Food Checker
            </Button>
            <Button
              data-testid="nav-recipes"
              variant={location === "/recipes" ? "default" : "outline"}
              size="lg"
              className="text-lg gap-2"
              onClick={() => setLocation("/recipes")}
            >
              <ChefHat className="w-5 h-5" />
              Recipe Maker
            </Button>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/recipes" component={Recipes} />
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
