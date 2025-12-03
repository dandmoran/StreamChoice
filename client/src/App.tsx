import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Watchlist from "@/pages/watchlist";
import GenrePage from "@/pages/genre";
import { useState } from "react";

function App() {
  // Lifted state for the prototype
  const [watchlist, setWatchlist] = useState<string[]>([]);

  const toggleWatchlist = (id: string) => {
    setWatchlist(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const removeFromWatchlist = (id: string) => {
    setWatchlist(prev => prev.filter(item => item !== id));
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Switch>
          <Route path="/">
            <Home watchlist={watchlist} toggleWatchlist={toggleWatchlist} />
          </Route>
          <Route path="/watchlist">
            <Watchlist watchlist={watchlist} removeFromWatchlist={removeFromWatchlist} />
          </Route>
          <Route path="/genre/:name">
            <GenrePage watchlist={watchlist} toggleWatchlist={toggleWatchlist} />
          </Route>
          <Route component={NotFound} />
        </Switch>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
