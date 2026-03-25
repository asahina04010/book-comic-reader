'use client';

import { useState } from 'react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuCheckboxGroup, DropdownMenuCheckboxItem } from './ui/dropdown-menu';
import { Button } from './ui/button';
import { Search } from 'lucide-react';

interface GenreFilterProps {
  genres: string[];
}

export const GenreFilter = ({ genres }: GenreFilterProps) => {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const handleGenreToggle = (genre: string) => {
    setSelectedGenres(prev => 
      prev.includes(genre) 
        ? prev.filter(g => g !== genre) 
        : [...prev, genre]
    );
  };

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold">Filter by Genre</h3>
        <Button variant="outline" size="icon" onClick={() => setSelectedGenres([])}>
          <Search className="h-4 w-4" />
        </Button>
      </div>
      <DropdownMenu 
        align="end" 
        className="w-64"
      >
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="w-full text-left p-2">
            {selectedGenres.length > 0 ? 
              `${selectedGenres.length} selected` : 
              'Select genres'
            }
            <svg xmlns="http://www.w3.org/2000/svg" className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="p-2 space-y-1">
          <DropdownMenuCheckboxGroup 
            value={selectedGenres} 
            onValueChange={setSelectedGenres}
          >
            {genres.map((genre: string) => (
              <DropdownMenuCheckboxItem key={genre} value={genre}>
                {genre}
              </DropdownMenuCheckboxItem>
            ))}
          </DropdownMenuCheckboxGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};