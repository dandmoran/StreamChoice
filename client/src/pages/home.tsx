import { useState, useMemo, useRef, useEffect } from "react";
import { Navbar } from "@/components/navbar";
import { MovieCard } from "@/components/movie-card";
import { MovieDetail } from "@/components/movie-detail";
import { mockContent, Content } from "@/lib/mockData";
import { Search, Filter, Check } from "lucide-react";
import bgImage from "@assets/generated_images/dark_cinematic_abstract_background_with_glowing_particles.png";
import { useColumnCount } from "@/hooks/use-column-count";
import { AnimatePresence } from "framer-motion";

// Simple local storage persistence hook could be added here, 
// but we'll just use state lifting in App for now.
// For this mockup, I'll assume props are passed or I'll just manage local state for demo.

interface HomeProps {
  watchlist: string[];
  toggleWatchlist: (id: string) => void;
}

export default function Home({ watchlist, toggleWatchlist }: HomeProps) {
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [showMovies, setShowMovies] = useState(true);
  const [showShows, setShowShows] = useState(true);
  const columns = useColumnCount();

  const allGenres = Array.from(new Set(mockContent.flatMap(c => c.genre)));

  const filteredContent = useMemo(() => {
    return mockContent.filter(c => {
      const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
      const matchesGenre = selectedGenre ? c.genre.includes(selectedGenre) : true;
      const matchesType = (c.type === 'movie' && showMovies) || (c.type === 'show' && showShows);
      return matchesSearch && matchesGenre && matchesType;
    });
  }, [search, selectedGenre, showMovies, showShows]);

  // Close expanded view if filters change
  useEffect(() => {
    setExpandedId(null);
  }, [search, selectedGenre, showMovies, showShows]);

  const handleCardClick = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
    // Optional: scroll to detail after a short delay to allow animation to start
  };

  // Render logic with detail row insertion
  const renderGrid = () => {
    const items = [];
    
    for (let i = 0; i < filteredContent.length; i++) {
      const content = filteredContent[i];
      items.push(
        <div key={content.id} onClick={() => handleCardClick(content.id)}>
           <MovieCard 
            content={content} 
            isInWatchlist={watchlist.includes(content.id)}
            onToggleWatchlist={(c) => {
              // Stop propagation is handled in the card for the button, but clicking the card itself expands
              toggleWatchlist(c.id);
            }}
          />
        </div>
      );

      // Check if we need to insert the expanded detail view
      if (expandedId) {
        // Find index of expanded item in filtered list
        const expandedIndex = filteredContent.findIndex(c => c.id === expandedId);
        
        // Calculate row end index
        const currentRow = Math.floor(expandedIndex / columns);
        const itemsInRow = Math.min(columns, filteredContent.length - (currentRow * columns));
        const lastIndexInRow = (currentRow * columns) + itemsInRow - 1;

        // If this is the last item in the row OR the last item in the list
        if (i === lastIndexInRow || i === filteredContent.length - 1) {
            // Check if the expanded item is actually in this row (or previous rows if we are at the end)
            // Wait, simpler logic:
            // If i is the end of the row containing the expanded item
            if (i === lastIndexInRow && expandedIndex >= currentRow * columns && expandedIndex <= lastIndexInRow) {
               const expandedContent = filteredContent.find(c => c.id === expandedId);
               if (expandedContent) {
                 items.push(
                   <MovieDetail 
                     key={`detail-${expandedId}`} 
                     content={expandedContent} 
                     onClose={() => setExpandedId(null)}
                     isInWatchlist={watchlist.includes(expandedId)}
                     onToggleWatchlist={(c) => toggleWatchlist(c.id)}
                   />
                 );
               }
            }
        }
      }
    }
    return items;
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <Navbar />

      {/* Hero Section */}
      <div className="relative h-[60vh] w-full overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={bgImage} 
            alt="Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center space-y-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-medium text-white/80 uppercase tracking-wider">Smart Streaming Optimizer</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight text-white drop-shadow-2xl">
            Stream <span className="text-primary">Smarter.</span>
          </h1>
          
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Stop paying for services you don't use. Select your favorite shows, and we'll calculate the perfect subscription bundle for you.
          </p>

          <div className="relative max-w-xl mx-auto mt-8">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search className="size-5 text-white/40" />
            </div>
            <input 
              type="text" 
              placeholder="Search for movies, shows..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white/10 border border-white/10 backdrop-blur-md text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="container mx-auto px-4 -mt-20 relative z-20">
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8 mt-10">
          {/* Type Filters */}
          <div className="flex items-center gap-4 shrink-0 bg-white/5 border border-white/10 rounded-full px-4 py-2 backdrop-blur-md">
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${showMovies ? 'bg-primary border-primary' : 'border-white/30 group-hover:border-white/50'}`}>
                {showMovies && <Check className="size-3.5 text-white" />}
              </div>
              <input 
                type="checkbox" 
                className="hidden" 
                checked={showMovies} 
                onChange={(e) => setShowMovies(e.target.checked)} 
              />
              <span className={`text-sm font-medium transition-colors ${showMovies ? 'text-white' : 'text-white/60'}`}>Movies</span>
            </label>
            <div className="w-px h-4 bg-white/10" />
            <label className="flex items-center gap-2 cursor-pointer group">
              <div className={`w-5 h-5 rounded flex items-center justify-center border transition-colors ${showShows ? 'bg-primary border-primary' : 'border-white/30 group-hover:border-white/50'}`}>
                {showShows && <Check className="size-3.5 text-white" />}
              </div>
              <input 
                type="checkbox" 
                className="hidden" 
                checked={showShows} 
                onChange={(e) => setShowShows(e.target.checked)} 
              />
              <span className={`text-sm font-medium transition-colors ${showShows ? 'text-white' : 'text-white/60'}`}>TV Shows</span>
            </label>
          </div>

          {/* Genre Filters */}
          <div className="flex items-center gap-4 overflow-x-auto pb-4 md:pb-4 scrollbar-visible mask-linear-gradient flex-1 min-w-0 w-full md:w-auto">
            <button 
              onClick={() => setSelectedGenre(null)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${!selectedGenre ? 'bg-primary text-white shadow-lg shadow-primary/25' : 'bg-secondary/50 text-white/60 hover:bg-secondary hover:text-white'}`}
          >
            All Genres
          </button>
          {allGenres.map(genre => (
            <button 
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${selectedGenre === genre ? 'bg-primary text-white shadow-lg shadow-primary/25' : 'bg-secondary/50 text-white/60 hover:bg-secondary hover:text-white'}`}
            >
              {genre}
            </button>
          ))}
        </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          <AnimatePresence mode="popLayout">
            {renderGrid()}
          </AnimatePresence>
        </div>
        
        {filteredContent.length === 0 && (
          <div className="text-center py-20 text-white/40">
            <p>No content found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
