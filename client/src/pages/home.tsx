import { useState, useRef } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { CheckCircle2, XCircle, Lightbulb, Clock, Loader2, AlertCircle, Star, Trash2, Milk, Wheat, Candy, Fish, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { FoodCheck, CheckFoodResponse, Favorite } from "@shared/schema";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentResult, setCurrentResult] = useState<CheckFoodResponse | null>(null);
  const [hasError, setHasError] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [showDeleteFor, setShowDeleteFor] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  const { data: history = [], isLoading: historyLoading } = useQuery<FoodCheck[]>({
    queryKey: ["/api/food-checks"],
  });

  const checkFoodMutation = useMutation({
    mutationFn: async (foodName: string) => {
      const response = await apiRequest("POST", "/api/check-food", { foodName });
      const data = await response.json() as CheckFoodResponse;
      return data;
    },
    onSuccess: (data) => {
      setCurrentResult(data);
      setHasError(false);
      queryClient.invalidateQueries({ queryKey: ["/api/food-checks"] });
    },
    onError: (error) => {
      console.error("Error checking food:", error);
      setHasError(true);
      setCurrentResult(null);
      toast({
        title: "Unable to check food",
        description: "We couldn't analyze this food right now. Please check your internet connection and try again.",
        variant: "destructive",
      });
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setHasError(false);
      checkFoodMutation.mutate(searchQuery.trim());
    }
  };

  const handleHistoryClick = (foodName: string) => {
    setSearchQuery(foodName);
    setHasError(false);
    checkFoodMutation.mutate(foodName);
  };

  const deleteFoodCheckMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/food-checks/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/food-checks"] });
      setShowDeleteFor(null);
      setDeleteConfirmId(null);
    },
  });

  const handleMouseEnter = (id: string) => {
    // Clear any existing timer
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    
    // Start 3-second timer
    hoverTimerRef.current = setTimeout(() => {
      setShowDeleteFor(id);
    }, 3000);
  };

  const handleMouseLeave = () => {
    // Clear timer if user stops hovering
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setShowDeleteFor(null);
  };

  const confirmDelete = () => {
    if (deleteConfirmId) {
      deleteFoodCheckMutation.mutate(deleteConfirmId);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-8 md:py-12">
        <header className="text-center mb-12">
          <img 
            src="/jess-avatar.png" 
            alt="Jess ready to eat" 
            className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-6 rounded-full shadow-lg"
            data-testid="img-logo-jess"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Can Jess Eat This?
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            A simple food checker for folks who love Jess.
          </p>
        </header>

        <form onSubmit={handleSearch} className="mb-12">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Enter a food name (e.g., Greek yogurt, salmon, bread)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-20 text-2xl px-6 border-2 rounded-xl"
                data-testid="input-food-search"
                disabled={checkFoodMutation.isPending}
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="h-20 min-w-48 text-xl font-semibold rounded-xl"
              disabled={checkFoodMutation.isPending || !searchQuery.trim()}
              data-testid="button-check-food"
            >
              {checkFoodMutation.isPending ? (
                <>
                  <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                  Checking...
                </>
              ) : (
                <>
                  <span className="text-2xl mr-2">🔍</span>
                  Check Food
                </>
              )}
            </Button>
          </div>
        </form>

        {checkFoodMutation.isPending && (
          <div className="text-center mb-12">
            <Loader2 className="w-16 h-16 mx-auto animate-spin text-primary mb-4" />
            <p className="text-2xl text-muted-foreground">Analyzing food for Jess...</p>
          </div>
        )}

        {hasError && !checkFoodMutation.isPending && (
          <div className="mb-12 animate-in fade-in duration-500">
            <Card className="rounded-2xl border-2 border-destructive/50 overflow-visible">
              <CardContent className="p-8">
                <div className="text-center">
                  <AlertCircle className="w-24 h-24 mx-auto mb-4 text-muted-foreground" />
                  <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                    Unable to Check
                  </h2>
                  <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground mb-6">
                    We couldn't analyze this food right now. This might be due to an internet connection issue.
                  </p>
                  <Button
                    onClick={() => {
                      if (searchQuery.trim()) {
                        setHasError(false);
                        checkFoodMutation.mutate(searchQuery.trim());
                      }
                    }}
                    size="lg"
                    className="text-xl h-16 px-8"
                    data-testid="button-retry"
                  >
                    Try Again
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {currentResult && !checkFoodMutation.isPending && !hasError && (
          <div className="mb-12 animate-in fade-in duration-500">
            <Card className="rounded-2xl border-2 overflow-visible">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  {currentResult.isSafe ? (
                    <div>
                      <CheckCircle2 className="w-24 h-24 mx-auto mb-4 text-primary" data-testid="icon-safe" />
                      <h2 className="text-6xl md:text-7xl font-bold text-primary mb-2" data-testid="text-result-status">
                        YES
                      </h2>
                      <p className="text-xl text-muted-foreground">This is safe for Jess!</p>
                    </div>
                  ) : (
                    <div>
                      <XCircle className="w-24 h-24 mx-auto mb-4 text-destructive" data-testid="icon-unsafe" />
                      <h2 className="text-6xl md:text-7xl font-bold text-destructive mb-2" data-testid="text-result-status">
                        NO
                      </h2>
                      <p className="text-xl text-muted-foreground">Jess should avoid this</p>
                    </div>
                  )}
                </div>

                <div className="border-t pt-6 mb-6">
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">Explanation</h3>
                  <p className="text-lg md:text-xl leading-relaxed text-foreground" data-testid="text-explanation">
                    {currentResult.explanation}
                  </p>
                </div>

                {currentResult.educationalTips && currentResult.educationalTips.length > 0 && (
                  <div className="bg-accent/30 rounded-xl p-6">
                    <div className="flex items-start gap-3 mb-4">
                      <Lightbulb className="w-8 h-8 text-accent-foreground flex-shrink-0 mt-1" />
                      <h3 className="text-xl font-semibold text-accent-foreground">Tips and Alternatives</h3>
                    </div>
                    <ul className="space-y-3" data-testid="list-educational-tips">
                      {currentResult.educationalTips.map((tip, index) => (
                        <li key={index} className="text-lg leading-relaxed text-accent-foreground flex items-start gap-2">
                          <span className="text-primary font-bold flex-shrink-0">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {!currentResult && !checkFoodMutation.isPending && (
          <div className="text-center mb-12 py-12">
            <Card className="rounded-2xl overflow-visible">
              <CardContent className="p-8">
                <div className="text-8xl mb-6 text-muted-foreground/50">🔍</div>
                <p className="text-2xl font-semibold text-foreground mb-8">
                  Enter a food name above to check if it's safe for Jess
                </p>
                
                <div className="border-t pt-8">
                  <h3 className="text-xl font-bold text-foreground mb-6">Jess's Dietary Restrictions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-destructive/10 md:col-span-2">
                      <Milk className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-base text-foreground">Severe Dairy Allergy</p>
                        <p className="text-sm text-muted-foreground">Milk, cheese, yogurt, butter, cream, whey</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-accent/20">
                      <AlertTriangle className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-base text-foreground">Allergies</p>
                        <p className="text-sm text-muted-foreground">Walnuts, Mangos, Pineapple</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-accent/20">
                      <Wheat className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-base text-foreground">No Gluten</p>
                        <p className="text-sm text-muted-foreground">Wheat, barley, rye, malt</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-accent/20">
                      <Candy className="w-6 h-6 text-destructive flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-base text-foreground">Low Sugar</p>
                        <p className="text-sm text-muted-foreground">No candy, desserts, HFCS</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 rounded-lg bg-accent/20">
                      <Fish className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-base text-foreground">Pescatarian</p>
                        <p className="text-sm text-muted-foreground">Fish OK, no meat/gelatin</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {history && history.length > 0 && (
          <Card className="rounded-2xl overflow-visible">
            <CardHeader className="p-6">
              <div className="flex items-center gap-3">
                <Clock className="w-8 h-8 text-primary" />
                <CardTitle className="text-2xl md:text-3xl font-bold text-foreground">Recent Checks</CardTitle>
              </div>
              <p className="text-muted-foreground mt-2">Click any item to check it again</p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="space-y-3 max-h-[500px] overflow-y-auto px-6 pb-6 pr-4" data-testid="list-recent-searches">
                {history.map((check) => (
                  <div
                    key={check.id}
                    className="cursor-pointer hover-elevate active-elevate-2 transition-all p-5 rounded-xl border border-border bg-card relative"
                    onClick={() => handleHistoryClick(check.foodName)}
                    onMouseEnter={() => handleMouseEnter(check.id)}
                    onMouseLeave={handleMouseLeave}
                    data-testid={`card-history-${check.id}`}
                  >
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      <p className="text-lg md:text-xl text-foreground flex-1 font-medium">
                        {check.foodName}
                      </p>
                      <div className="flex items-center gap-3">
                        {check.isSafe ? (
                          <Badge className="text-base px-4 py-2 bg-primary text-primary-foreground">
                            <CheckCircle2 className="w-5 h-5 mr-2" />
                            Safe
                          </Badge>
                        ) : (
                          <Badge variant="destructive" className="text-base px-4 py-2">
                            <XCircle className="w-5 h-5 mr-2" />
                            Avoid
                          </Badge>
                        )}
                        {showDeleteFor === check.id && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteConfirmId(check.id);
                            }}
                            className="opacity-40 hover:!opacity-100 transition-opacity ml-2"
                            data-testid={`button-delete-${check.id}`}
                            aria-label="Delete"
                          >
                            <Trash2 className="w-4 h-4 text-muted-foreground" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <footer className="text-center py-8 text-sm text-muted-foreground border-t mt-16">
        <p>Made with care for folks who love Jess 💚</p>
      </footer>

      <AlertDialog open={deleteConfirmId !== null} onOpenChange={(open) => !open && setDeleteConfirmId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this history item?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove this food check from your history. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-delete">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} data-testid="button-confirm-delete">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
