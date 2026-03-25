import { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Search } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { fetchSearchResults } from '../lib/api';

interface SearchBarProps {
  onSearchChange: (query: string) => void;
  placeholder?: string;
}

export const SearchBar = ({ onSearchChange, placeholder = "Search for books, comics, authors..." }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const { data: searchData, isLoading: loading } = useQuery({
    queryKey: ['search', query],
    queryFn: () => fetchSearchResults(query),
    enabled: query.length > 0,
  });

  // Update results when searchData changes
  if (searchData) {
    setResults(searchData);
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
  };

  return (
    <div className="mb-8">
      <form onSubmit={handleSubmit} className="flex max-w-xl mx-auto">
        <Input
          placeholder="Search for books, comics, authors..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
          }}
          className="flex-1"
        />
        <Button type="submit" className="ml-2" disabled={isLoading}>
          {isLoading ? 'Searching...' : <Search className="h-4 w-4 mr-2" />Search}
        </Button>
      </form>
      {loading && query.length > 0 && (
        <div className="mt-2 animate-pulse">Searching...</div>
      )}
      {results.length > 0 && !loading && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold mb-2">Search Results</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {results.slice(0, 6).map((item: any) => (
              <div key={item.id} className="bg-white rounded-lg shadow p-4">
                <h4 className="font-medium">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.author}</p>
                <p className="text-xs text-muted-foreground">{item.type}</p>
              </div>
            ))}
          </div>
          {results.length > 6 && (
            <p className="mt-2 text-sm text-muted-foreground">
              Showing 6 of {results.length} results
            </p>
          )}
        </div>
      )}
    </div>
  );
};