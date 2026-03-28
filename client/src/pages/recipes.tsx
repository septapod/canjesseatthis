import { useState, useRef, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, ChefHat, Search, ArrowLeft, ShoppingCart, CheckCircle2, AlertCircle, Trash2 } from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Recipe, GenerateRecipesResponse, RecipeDetails, RecipeOption } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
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
import jessChefImage from "@assets/jesschef_1761372271905.png";

export default function RecipesPage() {
  const [criteria, setCriteria] = useState("");
  const [adjustment, setAdjustment] = useState("");
  const [showAdjustment, setShowAdjustment] = useState(false);
  const [selectedOption, setSelectedOption] = useState<RecipeOption | null>(null);
  const [recipeOptions, setRecipeOptions] = useState<RecipeOption[]>([]);
  const [unsafeWarning, setUnsafeWarning] = useState<string | null>(null);
  const [recipeDetails, setRecipeDetails] = useState<RecipeDetails | null>(null);
  const [showDeleteFor, setShowDeleteFor] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  const { data: recipeHistory = [] } = useQuery<Recipe[]>({
    queryKey: ["/api/recipes"],
  });

  const deleteRecipeMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/recipes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/recipes"] });
      setShowDeleteFor(null);
      setDeleteConfirmId(null);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete recipe. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleMouseEnter = (id: string) => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
    }
    
    hoverTimerRef.current = setTimeout(() => {
      setShowDeleteFor(id);
    }, 3000);
  };

  const handleMouseLeave = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setShowDeleteFor(null);
  };

  const confirmDelete = () => {
    if (deleteConfirmId) {
      deleteRecipeMutation.mutate(deleteConfirmId);
    }
  };

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const generateMutation = useMutation({
    mutationFn: async ({ criteria, adjustment }: { criteria: string; adjustment?: string }) => {
      const response = await apiRequest("POST", "/api/generate-recipes", { criteria, adjustment });
      const data = await response.json() as GenerateRecipesResponse;
      return data;
    },
    onSuccess: (data) => {
      setRecipeOptions(data.options);
      setUnsafeWarning(data.unsafeIngredientWarning || null);
      setRecipeDetails(null);
      setSelectedOption(null);
      setShowAdjustment(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to generate recipes. Please try again.",
        variant: "destructive",
      });
    },
  });

  const detailsMutation = useMutation({
    mutationFn: async (option: RecipeOption) => {
      const response = await apiRequest("POST", "/api/get-recipe-details", {
        criteria,
        selectedRecipeName: option.name,
        selectedRecipeDescription: option.description,
      });
      const data = await response.json() as RecipeDetails;
      return data;
    },
    onSuccess: (data) => {
      setRecipeDetails(data);
      queryClient.invalidateQueries({ queryKey: ["/api/recipes"] });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to get recipe details. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!criteria.trim()) return;
    generateMutation.mutate({ criteria });
  };

  const handleAdjust = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adjustment.trim()) return;
    generateMutation.mutate({ criteria, adjustment });
  };

  const handleSelectOption = (option: RecipeOption) => {
    if (detailsMutation.isPending) return; // Prevent duplicate clicks
    setSelectedOption(option);
    detailsMutation.mutate(option);
  };

  const handleRecipeHistoryClick = (recipe: Recipe) => {
    setRecipeDetails({
      name: recipe.recipeName,
      description: recipe.description,
      ingredients: recipe.ingredients,
      instructions: recipe.instructions,
      groceryList: recipe.groceryList,
    });
    setRecipeOptions([]);
    setUnsafeWarning(null);
  };

  const handleBack = () => {
    if (recipeDetails) {
      setRecipeDetails(null);
      setSelectedOption(null);
    } else {
      setRecipeOptions([]);
      setUnsafeWarning(null);
      setCriteria("");
      setAdjustment("");
      setShowAdjustment(false);
    }
  };

  const showResults = recipeOptions.length > 0 && !recipeDetails;
  const showDetails = recipeDetails !== null;

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <header className="text-center mb-12">
          <img 
            src={jessChefImage}
            alt="Jess as a chef" 
            className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-6 rounded-full shadow-lg bg-primary/10"
            data-testid="img-logo-jess-chef"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Recipe Maker
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground">
            Find delicious recipes that are safe for Jess
          </p>
        </header>

        {/* Search Form */}
        {!showResults && !showDetails && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">What would you like to make?</CardTitle>
              <CardDescription className="text-base">
                Describe what you're looking for
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleGenerate} className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                  <Input
                    data-testid="input-recipe-criteria"
                    value={criteria}
                    onChange={(e) => setCriteria(e.target.value)}
                    placeholder="e.g., breakfast with eggs, warm soup..."
                    className="text-2xl h-20 pl-12 pr-6 border-2 rounded-xl"
                    disabled={generateMutation.isPending}
                  />
                </div>
                <Button
                  data-testid="button-generate-recipes"
                  type="submit"
                  size="lg"
                  className="w-full text-lg py-6"
                  disabled={!criteria.trim() || generateMutation.isPending}
                >
                  {generateMutation.isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Generating Recipes...
                    </>
                  ) : (
                    <>
                      <ChefHat className="w-5 h-5 mr-2" />
                      Find Recipes
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Recipe Options */}
        {showResults && (
          <div className="space-y-6">
            <div className="flex gap-3">
              <Button
                data-testid="button-back-to-search"
                onClick={handleBack}
                variant="outline"
                size="lg"
                className="text-lg"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                New Search
              </Button>
              <Button
                data-testid="button-show-adjustment"
                onClick={() => setShowAdjustment(!showAdjustment)}
                variant={showAdjustment ? "default" : "outline"}
                size="lg"
                className="text-lg"
              >
                <Search className="w-5 h-5 mr-2" />
                {showAdjustment ? "Hide Adjustment" : "Adjust Search"}
              </Button>
            </div>

            {/* Adjustment Input */}
            {showAdjustment && (
              <Card className="border-primary">
                <CardHeader>
                  <CardTitle className="text-xl">Adjust Your Search</CardTitle>
                  <CardDescription className="text-base">
                    Tell us what to change - like "no seafood" or "make it spicier"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleAdjust} className="space-y-4">
                    <div className="relative">
                      <Input
                        data-testid="input-adjustment"
                        value={adjustment}
                        onChange={(e) => setAdjustment(e.target.value)}
                        placeholder="e.g., no seafood, less spicy, vegetarian..."
                        className="text-2xl h-20 px-6 border-2 rounded-xl"
                        disabled={generateMutation.isPending}
                      />
                    </div>
                    <Button
                      data-testid="button-apply-adjustment"
                      type="submit"
                      size="lg"
                      className="w-full text-lg py-6"
                      disabled={!adjustment.trim() || generateMutation.isPending}
                    >
                      {generateMutation.isPending ? (
                        <>
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Finding Better Recipes...
                        </>
                      ) : (
                        <>
                          <Search className="w-5 h-5 mr-2" />
                          Find Better Recipes
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}

            {unsafeWarning && (
              <Card className="border-yellow-500 bg-yellow-50 dark:bg-yellow-950">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-base font-semibold text-yellow-900 dark:text-yellow-100">
                        Ingredient Note
                      </p>
                      <p className="text-base text-yellow-800 dark:text-yellow-200 mt-1">
                        {unsafeWarning}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Choose Your Recipe</h2>
              
              {/* Loading State */}
              {detailsMutation.isPending && (
                <Card className="border-primary">
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                      <p className="text-xl font-semibold text-foreground mb-2">
                        Creating your recipe...
                      </p>
                      <p className="text-lg text-muted-foreground">
                        This takes about 5-10 seconds
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
              
              <div className="grid gap-4">
                {recipeOptions.map((option, index) => (
                  <button
                    key={index}
                    className={`w-full text-left ${
                      detailsMutation.isPending ? 'pointer-events-none opacity-60' : ''
                    }`}
                    onClick={() => handleSelectOption(option)}
                    disabled={detailsMutation.isPending}
                    aria-disabled={detailsMutation.isPending}
                    data-testid={`card-recipe-option-${index}`}
                  >
                    <Card
                      className={`${
                        !detailsMutation.isPending ? 'hover-elevate active-elevate-2 cursor-pointer' : ''
                      } ${
                        detailsMutation.isPending && selectedOption?.name === option.name
                          ? 'border-primary'
                          : ''
                      }`}
                    >
                      <CardHeader>
                        <CardTitle className="text-xl flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                          {option.name}
                        </CardTitle>
                        <CardDescription className="text-base mt-1">
                          {option.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="bg-green-50 dark:bg-green-950 p-3 rounded-lg">
                          <p className="text-base text-green-900 dark:text-green-100">
                            <span className="font-semibold">Safe for Jess:</span> {option.whySafe}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Recipe Details */}
        {showDetails && recipeDetails && (
          <div className="space-y-6">
            <Button
              data-testid="button-back-to-options"
              onClick={handleBack}
              variant="outline"
              size="lg"
              className="text-lg"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Options
            </Button>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{recipeDetails.name}</CardTitle>
                <CardDescription className="text-base mt-2">
                  {recipeDetails.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Ingredients */}
                <div>
                  <h3 className="text-xl font-bold mb-3">Ingredients</h3>
                  <ul className="space-y-1.5" data-testid="list-ingredients">
                    {recipeDetails.ingredients.map((ing, index) => (
                      <li key={index} className="text-base flex items-start gap-2">
                        <span className="text-primary font-bold flex-shrink-0">•</span>
                        <span>
                          <span className="font-semibold">{ing.amount}</span> {ing.item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Instructions */}
                <div>
                  <h3 className="text-xl font-bold mb-3">Instructions</h3>
                  <ol className="space-y-3" data-testid="list-instructions">
                    {recipeDetails.instructions.map((step, index) => (
                      <li key={index} className="text-base flex items-start gap-2">
                        <span className="font-bold text-primary flex-shrink-0 min-w-[1.5rem]">
                          {index + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Grocery List */}
                <div className="bg-accent/30 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <ShoppingCart className="w-5 h-5 text-accent-foreground" />
                    <h3 className="text-xl font-bold text-accent-foreground">Grocery List</h3>
                  </div>
                  <div className="space-y-4" data-testid="grocery-list">
                    {recipeDetails.groceryList.map((category, index) => (
                      <div key={index}>
                        <h4 className="text-base font-semibold text-accent-foreground mb-1">
                          {category.category}
                        </h4>
                        <ul className="space-y-0.5">
                          {category.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="text-base text-accent-foreground flex items-start gap-2">
                              <span className="text-primary font-bold flex-shrink-0">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Recipe History */}
        {!showResults && !showDetails && recipeHistory.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Recipe Book</CardTitle>
              <CardDescription className="text-base">
                Click any recipe to view it again
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2" data-testid="list-recipe-history">
                {recipeHistory.slice(0, 5).map((recipe) => (
                  <div
                    key={recipe.id}
                    className="p-3 border rounded-lg hover-elevate active-elevate-2 cursor-pointer flex items-start justify-between"
                    onMouseEnter={() => handleMouseEnter(recipe.id)}
                    onMouseLeave={handleMouseLeave}
                    onClick={() => handleRecipeHistoryClick(recipe)}
                    data-testid={`recipe-history-${recipe.id}`}
                  >
                    <div className="flex-1">
                      <h4 className="text-base font-semibold">{recipe.recipeName}</h4>
                      <p className="text-sm text-muted-foreground mt-0.5">{recipe.description}</p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteConfirmId(recipe.id);
                      }}
                      className={`opacity-0 hover:!opacity-100 transition-opacity ml-2 ${showDeleteFor === recipe.id ? 'opacity-40' : ''}`}
                      data-testid={`button-delete-${recipe.id}`}
                      aria-label="Delete"
                      style={{ visibility: showDeleteFor === recipe.id ? 'visible' : 'hidden' }}
                    >
                      <Trash2 className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteConfirmId !== null} onOpenChange={(open) => !open && setDeleteConfirmId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this recipe?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove this recipe from your history. This action cannot be undone.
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
