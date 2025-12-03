import { Link, useLocation } from "wouter";
import { Search, Tv, BarChart3 } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
              <Tv className="text-white size-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-white">Notlfix</span>
          </a>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/">
            <a className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              location === "/" ? "text-white" : "text-white/60"
            )}>
              Discover
            </a>
          </Link>
          <Link href="/watchlist">
            <a className={cn(
              "text-sm font-medium transition-colors hover:text-primary flex items-center gap-2",
              location === "/watchlist" ? "text-white" : "text-white/60"
            )}>
              <BarChart3 className="size-4" />
              Optimizer
            </a>
          </Link>
          <div className="size-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center">
            <span className="text-xs font-medium">JD</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
