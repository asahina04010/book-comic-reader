import { BookCard } from './components/BookCard';
import { ComicCard } from './components/ComicCard';
import { SearchBar } from './components/SearchBar';
import { GenreFilter } from './components/GenreFilter';
import { ContinueReading } from './components/ContinueReading';
import { TrendingCarousel } from './components/TrendingCarousel';
import { useQuery } from '@tanstack/react-query';
import { fetchTrending, fetchGenres, fetchContinueReading } from './lib/api';

export default function HomePage() {
  const { data: trending = [], isLoading: loadingTrending } = useQuery({
    queryKey: ['trending'],
    queryFn: fetchTrending
  });

  const { data: genres = [], isLoading: loadingGenres } = useQuery({
    queryKey: ['genres'],
    queryFn: fetchGenres
  });

  const { data: continueReading = [], isLoading: loadingContinue } = useQuery({
    queryKey: ['continueReading'],
    queryFn: fetchContinueReading
  });

  if (loadingTrending || loadingGenres || loadingContinue) {
    return <div className="p-6 animate-pulse">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <SearchBar onSearchChange={(query) => { /* handle search if needed */ }} />
        <TrendingCarousel items={trending} />
        <GenreFilter genres={genres} />
        <ContinueReading items={continueReading} />
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Popular Books</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trending.slice(0, 9).map((book: any) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Popular Comics</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trending.slice(9, 18).map((comic: any) => (
              <ComicCard key={comic.id} comic={comic} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}