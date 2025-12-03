import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Watchlist from "@/pages/watchlist";
import { useQuery, useMutation } from "@tanstack/react-query";
import { watchlistApi } from "@/lib/api";
import { toast } from "sonner";

function AppContent() {
  // Fetch watchlist from backend
  const { data: watchlistItems = [], refetch } = useQuery({
    queryKey: ["watchlist"],
    queryFn: watchlistApi.getAll,
  });

  // Extract just the content IDs for easy checking
  const watchlist = watchlistItems.map(item => item.contentId);

  // Add to watchlist mutation
  const addMutation = useMutation({
    mutationFn: watchlistApi.add,
    onSuccess: () => {
      refetch();
      toast.success("Added to watchlist");
    },
    onError: (error: Error) => {
      if (error.message.includes("already")) {
        toast.info("Already in watchlist");
      } else {
        toast.error("Failed to add to watchlist");
      }
    },
  });

  // Remove from watchlist mutation
  const removeMutation = useMutation({
    mutationFn: watchlistApi.remove,
    onSuccess: () => {
      refetch();
      toast.success("Removed from watchlist");
    },
    onError: () => {
      toast.error("Failed to remove from watchlist");
    },
  });

  const toggleWatchlist = (id: string) => {
    if (watchlist.includes(id)) {
      removeMutation.mutate(id);
    } else {
      addMutation.mutate(id);
    }
  };

  const removeFromWatchlist = (id: string) => {
    removeMutation.mutate(id);
  };

  return (
    <TooltipProvider>
      <Toaster />
      <Switch>
        <Route path="/">
          <Home watchlist={watchlist} toggleWatchlist={toggleWatchlist} />
        </Route>
        <Route path="/watchlist">
          <Watchlist watchlist={watchlist} removeFromWatchlist={removeFromWatchlist} />
        </Route>
        <Route component={NotFound} />
      </Switch>
    </TooltipProvider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
