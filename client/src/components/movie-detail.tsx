import { Content, services } from "@/lib/mockData";
import { X, Play, Plus, Check, ThumbsUp, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface MovieDetailProps {
  content: Content;
  onClose: () => void;
  isInWatchlist: boolean;
  onToggleWatchlist: (content: Content) => void;
}

export function MovieDetail({ content, onClose, isInWatchlist, onToggleWatchlist }: MovieDetailProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="col-span-full w-full overflow-hidden rounded-2xl my-6 scroll-mt-24"
      id={`detail-${content.id}`}
    >
      <div className="relative w-full bg-secondary/50 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
        {/* Backdrop Image (using poster as fallback with blur) */}
        <div className="absolute inset-0 z-0">
          <img 
            src={content.poster} 
            alt="" 
            className="w-full h-full object-cover blur-xl opacity-30 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 p-6 md:p-10 flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="shrink-0 hidden md:block">
            <img 
              src={content.poster} 
              alt={content.title} 
              className="w-48 h-72 object-cover rounded-lg shadow-2xl border border-white/10 rotate-1"
            />
          </div>

          {/* Info */}
          <div className="flex-1 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white">{content.title}</h2>
                <button 
                  onClick={onClose}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="text-green-500 font-bold">{content.rating * 10}% Match</span>
                <span>{content.year}</span>
                <span className="border border-white/20 px-1 rounded text-xs">HD</span>
                <span className="capitalize">{content.genre.join(", ")}</span>
              </div>
            </div>

            <p className="text-lg text-white/80 max-w-2xl leading-relaxed">
              {content.description}
            </p>

            <div className="flex flex-wrap gap-3">
               <button className="flex items-center gap-2 px-6 py-3 rounded bg-white text-black font-bold hover:bg-white/90 transition-colors">
                 <Play className="size-5 fill-current" />
                 Play Trailer
               </button>
               <button 
                 onClick={() => onToggleWatchlist(content)}
                 className="flex items-center gap-2 px-6 py-3 rounded bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/10"
               >
                 {isInWatchlist ? <Check className="size-5" /> : <Plus className="size-5" />}
                 {isInWatchlist ? "In Watchlist" : "Add to Watchlist"}
               </button>
               <button className="p-3 rounded-full border border-white/10 hover:bg-white/10 transition-colors">
                 <ThumbsUp className="size-5" />
               </button>
            </div>

            <div className="pt-6 border-t border-white/10">
               <p className="text-sm text-muted-foreground mb-3">Available on:</p>
               <div className="flex gap-4">
                  {content.services.map(serviceId => {
                    const service = services.find(s => s.id === serviceId);
                    if (!service) return null;
                    return (
                      <div key={serviceId} className="flex items-center gap-2">
                        <div 
                          className="size-8 rounded-full flex items-center justify-center text-xs font-bold text-white border border-white/10"
                          style={{ backgroundColor: service.color }}
                        >
                          {service.name[0]}
                        </div>
                        <span className="font-medium text-sm">{service.name}</span>
                      </div>
                    );
                  })}
               </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
