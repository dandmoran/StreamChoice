import { useMemo } from "react";
import { Navbar } from "@/components/navbar";
import { mockContent, services } from "@/lib/mockData";
import { Trash2, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

interface WatchlistProps {
  watchlist: string[];
  removeFromWatchlist: (id: string) => void;
}

export default function Watchlist({ watchlist, removeFromWatchlist }: WatchlistProps) {
  const watchlistContent = useMemo(() => 
    mockContent.filter(c => watchlist.includes(c.id)), 
  [watchlist]);

  // Calculate Optimization
  const analysis = useMemo(() => {
    if (watchlistContent.length === 0) return null;

    // Count service frequency
    const serviceCounts: Record<string, number> = {};
    watchlistContent.forEach(item => {
      item.services.forEach(serviceId => {
        serviceCounts[serviceId] = (serviceCounts[serviceId] || 0) + 1;
      });
    });

    // Find services needed to cover all content
    // This is a set cover problem, but for simplicity we'll use a greedy approach or just list coverage
    
    // Simple logic: Which single service covers the most?
    const sortedServices = Object.entries(serviceCounts)
      .sort(([, a], [, b]) => b - a)
      .map(([id]) => services.find(s => s.id === id)!);

    // Calculate "Best Bundle" (Top 2 services)
    const bestBundle = sortedServices.slice(0, 2);
    const bundleCost = bestBundle.reduce((acc, s) => acc + s.price, 0);
    
    // Calculate coverage of the bundle
    const coveredItems = watchlistContent.filter(item => 
      item.services.some(sId => bestBundle.some(bs => bs.id === sId))
    );
    const coveragePercentage = Math.round((coveredItems.length / watchlistContent.length) * 100);
    
    const allServicesCost = services.reduce((acc, s) => acc + s.price, 0);
    const savings = allServicesCost - bundleCost;

    return {
      bestBundle,
      bundleCost,
      coveragePercentage,
      savings,
      uncoveredCount: watchlistContent.length - coveredItems.length
    };
  }, [watchlistContent]);

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left: List */}
          <div className="flex-1 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-display font-bold">Your Watchlist</h1>
              <span className="text-muted-foreground">{watchlistContent.length} items</span>
            </div>

            {watchlistContent.length === 0 ? (
              <div className="py-20 text-center border border-dashed border-white/10 rounded-2xl bg-white/5">
                <h3 className="text-xl font-display font-semibold mb-2">Your list is empty</h3>
                <p className="text-muted-foreground mb-6">Start adding movies and shows to generate your optimization report.</p>
                <Link href="/">
                  <a className="px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-colors">
                    Browse Content
                  </a>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {watchlistContent.map(item => (
                  <div key={item.id} className="flex gap-4 p-4 rounded-xl bg-secondary/30 border border-white/5 hover:bg-secondary/50 transition-colors group">
                    <img src={item.poster} alt={item.title} className="w-20 h-28 object-cover rounded-lg shadow-lg" />
                    <div className="flex-1 py-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-display font-bold text-lg">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.year} • {item.type === 'movie' ? 'Movie' : 'TV Series'}</p>
                        </div>
                        <button 
                          onClick={() => removeFromWatchlist(item.id)}
                          className="text-muted-foreground hover:text-destructive transition-colors p-2"
                        >
                          <Trash2 className="size-5" />
                        </button>
                      </div>
                      
                      <div className="mt-4 flex items-center gap-2">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">Available on:</span>
                        <div className="flex -space-x-2">
                          {item.services.map(serviceId => {
                            const service = services.find(s => s.id === serviceId);
                            if (!service) return null;
                            return (
                              <div 
                                key={serviceId} 
                                className="size-6 rounded-full border border-background flex items-center justify-center text-[8px] font-bold text-white"
                                style={{ backgroundColor: service.color }}
                                title={service.name}
                              >
                                {service.name[0]}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Analysis (Sticky) */}
          {watchlistContent.length > 0 && analysis && (
            <div className="lg:w-[400px]">
              <div className="sticky top-24 space-y-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-secondary to-background border border-white/10 shadow-2xl">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 rounded-lg bg-primary/20 text-primary">
                      <TrendingUp className="size-6" />
                    </div>
                    <div>
                      <h2 className="font-display font-bold text-xl">Optimization Report</h2>
                      <p className="text-xs text-muted-foreground">Based on your selection</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Recommended Bundle</span>
                        <span className="font-bold text-white">${analysis.bundleCost.toFixed(2)}/mo</span>
                      </div>
                      <div className="flex gap-3">
                        {analysis.bestBundle.map(service => (
                          <div 
                            key={service.id}
                            className="flex-1 p-3 rounded-xl flex items-center gap-3 border border-white/5 bg-white/5"
                          >
                            <div 
                              className="size-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                              style={{ backgroundColor: service.color }}
                            >
                              {service.name[0]}
                            </div>
                            <div>
                              <div className="font-bold text-sm">{service.name}</div>
                              <div className="text-xs text-muted-foreground">${service.price}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-white/10">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Coverage</span>
                        <span className={`font-bold ${analysis.coveragePercentage === 100 ? 'text-green-500' : 'text-yellow-500'}`}>
                          {analysis.coveragePercentage}%
                        </span>
                      </div>
                      <div className="h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${analysis.coveragePercentage === 100 ? 'bg-green-500' : 'bg-yellow-500'}`}
                          style={{ width: `${analysis.coveragePercentage}%` }}
                        />
                      </div>
                      {analysis.uncoveredCount > 0 && (
                        <div className="flex items-center gap-2 text-xs text-yellow-500/80 bg-yellow-500/10 p-2 rounded-lg">
                          <AlertCircle className="size-4" />
                          <span>{analysis.uncoveredCount} items not included in this bundle.</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-white/10">
                      <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-4">
                        <CheckCircle2 className="size-8 text-green-500" />
                        <div>
                          <div className="text-xs font-bold text-green-500 uppercase tracking-wide">Monthly Savings</div>
                          <div className="text-2xl font-display font-bold text-white">${analysis.savings.toFixed(2)}</div>
                          <div className="text-xs text-green-500/60">vs subscribing to all services</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
