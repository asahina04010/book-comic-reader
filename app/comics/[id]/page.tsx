import { ComicCard } from '@/components/ComicCard';
import { ComicReader } from '@/components/ComicReader';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { fetchComicById } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Star, MessageSquare, Share2, BookOpen, Loader2 } from 'lucide-react';

export default function ComicDetailPage() {
  const { id } = useParams<{ id: string }>();
  const comicId = parseInt(id);

  const { data: comic, isLoading: loading, error } = useQuery({
    queryKey: ['comic', comicId],
    queryFn: () => fetchComicById(comicId),
    enabled: !isNaN(comicId)
  });

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center p-6"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center p-6">Error loading comic details</div>;
  }

  if (!comic) {
    return <div className="min-h-screen flex items-center justify-center p-6">Comic not found</div>;
  }

  // Mock related recommendations (in a real app, this would come from API)
  const relatedComics = [
    {
      id: 6,
      title: "Watchmen",
      author: "Alan Moore",
      coverImage: "/images/comic1.jpg",
      rating: 4.9,
      genres: ["Superhero", "Dystopian"],
      publicationYear: 1986,
      pageCount: 416,
      description: "A groundbreaking superhero graphic novel."
    },
    {
      id: 7,
      title: "Maus",
      author: "Art Spiegelman",
      coverImage: "/images/comic2.jpg",
      rating: 4.8,
      genres: ["Historical", "Biography"],
      publicationYear: 1991,
      pageCount: 296,
      description: "A graphic novel about the Holocaust."
    },
    {
      id: 8,
      title: "Sandman",
      author: "Neil Gaiman",
      coverImage: "/images/comic3.jpg",
      rating: 4.7,
      genres: ["Fantasy", "Horror"],
      publicationYear: 1989,
      pageCount: 256,
      description: "A fantasy comic series about Dream, one of the Endless."
    }
  ].filter(c => c.id !== comicId);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Comic Info */}
          <div className="lg:w-1/2">
            <Card className="mb-6">
              <CardHeader className="pb-0">
                <div className="relative h-64 w-full overflow-hidden rounded-t-lg">
                  <img 
                    src={comic.coverImage} 
                    alt={comic.title} 
                    className="object-cover w-full h-full"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-2xl font-bold mb-4">{comic.title}</CardTitle>
                <CardDescription className="text-lg text-muted-foreground mb-4">{comic.author}</CardDescription>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {comic.genres.map((genre: string, index: number) => (
                    <span 
                      key={index} 
                      className="px-3 py-1 text-sm font-medium bg-muted rounded-full"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-muted-foreground">
                  <div>Publication Year: <span className="font-normal">{comic.publicationYear}</span></div>
                  <div>Page Count: <span className="font-normal">{comic.pageCount}</span></div>
                  <div>Rating: 
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span 
                          key={star} 
                          className={`text-yellow-400 ${star <= comic.rating ? '' : 'text-muted-foreground/50'}`}
                        >
                          ⭐
                        </span>
                      ))}
                    </div>
                    <span className="ml-2">{comic.rating}</span>
                  </div>
                  <div>Genre: <span className="font-normal">{comic.genres.join(', ')}</span></div>
                </div>
                
                <p className="text-gray-600 mb-6">{comic.description}</p>
                
                <div className="flex items-center justify-between">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      // Open reader in modal or new page
                      // For now, we'll just show an alert
                      alert('Opening comic reader...');
                    }}
                  >
                    Start Reading
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    aria-label="Bookmark"
                  >
                    <BookOpen className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Recommendations and Actions */}
          <div className="lg:w-1/2 space-y-6">
            {/* Reader Preview (small version) */}
            <Card className="mb-6">
              <CardHeader className="pb-0">
                <h3 className="text-lg font-bold">Continue Reading</h3>
              </CardHeader>
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-28 bg-gray-200 flex items-center justify-center rounded text-sm">
                    {comic.title.length > 8 ? comic.title.substring(0, 8) + '...' : comic.title}
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className="font-medium">{comic.title}</p>
                    <p className="text-sm text-muted-foreground">Chapter 3 • Page 45</p>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-primary h-2.5 rounded-full" style={{ width: '30%' }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground text-right">30%</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button variant="outline" width="full">
                  Continue Reading
                </Button>
              </CardFooter>
            </Card>
            
            {/* Related Recommendations */}
            <Card>
              <CardHeader className="pb-0">
                <h3 className="text-lg font-bold">You Might Also Like</h3>
              </CardHeader>
              <CardContent className="p-4">
                <div className="space-y-4">
                  {relatedComics.map((relatedComic: any) => (
                    <div key={relatedComic.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="w-16 h-20 bg-gray-200 flex items-center justify-center rounded text-xs">
                        {relatedComic.title.length > 6 ? relatedComic.title.substring(0, 6) + '..' : relatedComic.title}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{relatedComic.title}</p>
                        <p className="text-sm text-muted-foreground">{relatedComic.author}</p>
                        <div className="flex items-center space-x-1 mt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span 
                              key={star} 
                              className={`text-yellow-400 text-xs ${star <= relatedComic.rating ? '' : 'text-muted-foreground/50'}`}
                            >
                              ⭐
                            </span>
                          ))}
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        aria-label={`Read ${relatedComic.title}`}
                      >
                        <BookOpen className="h-3 w-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}