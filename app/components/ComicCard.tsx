import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Bookmark } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

interface ComicCardProps {
  comic: {
    id: number;
    title: string;
    author: string;
    coverImage: string;
    rating: number;
    genres: string[];
    publicationYear: number;
    pageCount: number;
    description: string;
  };
}

export const ComicCard = ({ comic }: ComicCardProps) => {
  const { toast } = useToast();

  const handleBookmark = () => {
    toast({
      title: "Bookmarked!",
      description: `${comic.title} has been added to your library.`,
    });
  };

  return (
    <Link to={`/comics/${comic.id}`} className="group">
      <Card className="w-full h-full group-hover:shadow-lg transition-shadow">
        <CardHeader className="pb-0">
          <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
            <img 
              src={comic.coverImage} 
              alt={comic.title} 
              className="object-cover w-full h-full"
            />
            <button 
              onClick={handleBookmark}
              className="absolute top-2 right-2 p-1 rounded-full bg-white/70 hover:bg-white/90 transition-colors"
              aria-label="Bookmark"
            >
              <Bookmark className="h-4 w-4 text-gray-600 hover:text-primary" />
            </button>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <CardTitle className="text-lg font-semibold mb-2">{comic.title}</CardTitle>
          <CardDescription className="text-sm text-muted-foreground mb-2 line-clamp-2">
            {comic.author}
          </CardDescription>
          <div className="flex flex-wrap gap-1 mb-2">
            {comic.genres.map((genre: string, index: number) => (
              <span 
                key={index} 
                className="px-2 py-0.5 text-xs font-medium bg-muted rounded-full"
              >
                {genre}
              </span>
            ))}
          </div>
          <div className="text-xs text-muted-foreground">
            {comic.publicationYear} • {comic.pageCount} pages
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-between p-4 pt-0">
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <span 
                key={star} 
                className={`text-yellow-400 ${star <= comic.rating ? '' : 'text-muted-foreground/50'}`}
              >
                ⭐
              </span>
            ))}
          </div>
          <span className="text-sm font-medium">{comic.rating}</span>
        </CardFooter>
      </Card>
    </Link>
  );
};