'use client';

import { BookCard } from '@/app/components/BookCard';
import { SearchBar } from '@/app/components/SearchBar';
import { GenreFilter } from '@/app/components/GenreFilter';
import { useQuery } from '@tanstack/react-query';
import { fetchTrending, fetchGenres } from '@/app/lib/api';
import { useState } from 'react';

export default function BooksPage() {
  const { data: books, isLoading: loadingBooks } = useQuery({
    queryKey: ['books'],
    queryFn: fetchTrending
  });

  const { data: genres, isLoading: loadingGenres } = useQuery({
    queryKey: ['genres'],
    queryFn: fetchGenres
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'rating' | 'newest' | 'alphabetical'>('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter and sort books
  const filteredBooks = (books as any[] || []).filter((book: any) => {
    // Search filter
    if (searchQuery) {
      const searchLower = searchQuery.toLowerCase();
      if (!book.title.toLowerCase().includes(searchLower) && 
          !book.author.toLowerCase().includes(searchLower)) {
        return false;
      }
    }
    
    // Genre filter
    if (selectedGenres.length > 0) {
      const hasGenre = selectedGenres.some(selectedGenre => 
        book.genres.toLowerCase().includes(selectedGenre.toLowerCase())
      );
      if (!hasGenre) return false;
    }
    
    return true;
  });

  const sortedBooks = [...filteredBooks].sort((a: any, b: any) => {
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    } else if (sortBy === 'newest') {
      return b.publicationYear - a.publicationYear;
    } else if (sortBy === 'alphabetical') {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  if (loadingBooks || loadingGenres) {
    return <div className="min-h-screen flex items-center justify-center p-6">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Books Library</h1>
          <p className="text-muted-foreground">Explore our collection of books</p>
        </div>
        
        <SearchBar 
          onSearchChange={setSearchQuery} 
          placeholder="Search for books..."
        />
        
        <div className="mb-6 flex flex-wrap gap-4">
          <GenreFilter 
            genres={genres} 
            onGenreChange={setSelectedGenres} 
          />
          
          <div className="flex items-center space-x-4">
            <label className="text-sm font-medium">Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value as any)}
              className="border rounded px-3 py-1"
            >
              <option value="rating">Rating</option>
              <option value="newest">Newest</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </div>
          
          <div className="flex items-center space-x-4 ml-auto">
            <label className="text-sm font-medium">View:</label>
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setViewMode('grid')}
                className={`flex items-center justify-center w-10 h-10 rounded ${viewMode === 'grid' ? 'bg-primary/10 text-primary' : ''}`}
                aria-label="Grid view"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16" />
                </svg>
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`flex items-center justify-center w-10 h-10 rounded ${viewMode === 'list' ? 'bg-primary/10 text-primary' : ''}`}
                aria-label="List view"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h3m4 0h3m-7 0h3M8 11h3m4 0h3m-7 0h3M8 15h3m4 0h3m-7 0h3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {sortedBooks.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No books found matching your criteria.</p>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 
            'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6' : 
            'space-y-6'
          }>
            {sortedBooks.map((book: any) => (
              <div key={book.id}>
                <BookCard book={book} />
              </div>
            ))}
          </div>
        )}
        
        {/* Pagination placeholder */}
        {sortedBooks.length > 0 && (
          <div className="mt-8 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {Math.min(sortedBooks.length, 20)} of {sortedBooks.length} books
            </p>
            <div className="flex space-x-2">
              <button 
                disabled={true} 
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Previous
              </button>
              <button 
                disabled={true} 
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}