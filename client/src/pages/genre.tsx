import { useMemo } from "react";
import { useRoute } from "wouter";
import { Navbar } from "@/components/navbar";
import { MovieCard } from "@/components/movie-card";
import { mockContent } from "@/lib/mockData";
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

interface GenrePageProps {
  watchlist: string[];
  toggleWatchlist: (id: string) => void;
}

export default function GenrePage({ watchlist, toggleWatchlist }: GenrePageProps) {
  const [match, params] = useRoute("/genre/:name");
  const genreName = params?.name ? decodeURIComponent(params.name) : "";

  const genreContent = useMemo(() => {
    if (!genreName) return [];
    return mockContent.filter(c => c.genre.includes(genreName));
  }, [genreName]);

  if (!match) return null;

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <Navbar />
      
      <div className="container mx-auto px-4 pt-24">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <a className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
              <ArrowLeft className="size-5 text-white" />
            </a>
          </Link>
          <div>
            <h1 className="text-3xl font-display font-bold text-white">{genreName}</h1>
            <p className="text-muted-foreground">{genreContent.length} titles found</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {genreContent.map(content => (
            <MovieCard 
              key={content.id} 
              content={content} 
              isInWatchlist={watchlist.includes(content.id)}
              onToggleWatchlist={(c) => toggleWatchlist(c.id)}
            />
          ))}
        </div>
        
        {genreContent.length === 0 && (
          <div className="text-center py-20 text-white/40">
            <p>No content found for this genre.</p>
          </div>
        )}
      </div>
    </div>
  );
}
