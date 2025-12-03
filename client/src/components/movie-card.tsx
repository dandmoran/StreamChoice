import { Content, services } from "@/lib/mockData";
import { Plus, Check, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Link } from "wouter";

interface MovieCardProps {
  content: Content;
  isInWatchlist: boolean;
  onToggleWatchlist: (content: Content) => void;
}

export function MovieCard({ content, isInWatchlist, onToggleWatchlist }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative flex flex-col gap-3"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-secondary border border-white/5 transition-all hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/50">
        <img 
          src={content.poster} 
          alt={content.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:opacity-40"
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

        {/* Content Info */}
        <div className="absolute inset-0 p-4 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20 uppercase tracking-wider">
                {content.type}
              </span>
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="size-3 fill-current" />
                <span className="text-xs font-bold text-white">{content.rating}</span>
              </div>
            </div>

            <h3 className="font-display font-bold text-lg leading-tight text-white line-clamp-2">
              {content.title}
            </h3>

            <div className="pt-2 opacity-0 group-hover:opacity-100 transition-opacity delay-150 flex items-center justify-between">
              <div className="flex -space-x-2">
                {content.services.map(serviceId => {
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
              
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Prevent card expansion when clicking button
                  e.preventDefault();
                  onToggleWatchlist(content);
                }}
                className={cn(
                  "size-8 rounded-full flex items-center justify-center transition-colors",
                  isInWatchlist 
                    ? "bg-primary text-white" 
                    : "bg-white/10 text-white hover:bg-white/20"
                )}
              >
                {isInWatchlist ? <Check className="size-4" /> : <Plus className="size-4" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Genre Chips - Outside the card image */}
      <div className="flex flex-wrap gap-1.5">
        {content.genre.slice(0, 3).map(g => (
          <Link key={g} href={`/genre/${encodeURIComponent(g)}`}>
            <a 
              onClick={(e) => e.stopPropagation()} 
              className="text-[10px] font-medium text-white/50 hover:text-primary bg-white/5 hover:bg-white/10 px-2 py-1 rounded-md transition-colors border border-white/5"
            >
              {g}
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
}
