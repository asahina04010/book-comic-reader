import { BookCard } from '@/components/BookCard';
import { ComicCard } from '@/components/ComicCard';
import { BookReader } from '@/components/BookReader';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { fetchBookById } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Star, MessageSquare, Share2, BookOpen, Loader2 } from 'lucide-react';

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const bookId = parseInt(id);

  const { data: book, isLoading: loading, error } = useQuery({
    queryKey: ['book', bookId],
    queryFn: () => fetchBookById(bookId),
    enabled: !isNaN(bookId)
  });

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center p-6"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  if (error) {
    return <div className="min-h-screen flex items-center justify-center p-6">Error loading book details</div>;
  }

  if (!book) {
    return <div className="min-h-screen flex items-center justify-center p-6">Book not found</div>;
  }

  // Mock related recommendations (in a real app, this would come from API)
  const relatedBooks = [
    {
      id: 2,
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      coverImage: "/images/book2.jpg",
      rating: 4.8,
      genres: ["Classic", "Fiction"],
      publicationYear: 1960,
      pageCount: 281,
      description: "A gripping tale of racial injustice and childhood innocence."
    },
    {
      id: 3,
      title: "1984",
      author: "George Orwell",
      coverImage: "/images/book3.jpg",
      rating: 4.7,
      genres: ["Dystopian", "Science Fiction"],
      publicationYear: 1949,
      pageCount: 328,
      description: "A dystopian social science fiction novel about totalitarianism."
    },
    {
      id: 4,
      title: "Pride and Prejudice",
      author: "Jane Austen",
      coverImage: "/images/book4.jpg",
      rating: 4.6,
      genres: ["Romance", "Classic"],
      publicationYear: 1813,
      pageCount: 432,
      description: "A romantic novel of manners that follows Elizabeth Bennet."
    }
  ].filter(b => b.id !== bookId);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Book Info */}
          <div className="lg:w-1/2">
            <Card className="mb-6">
              <CardHeader className="pb-0">
                <div className="relative h-64 w-full overflow-hidden rounded-t-lg">
                  <img 
                    src={book.coverImage} 
                    alt={book.title} 
                    className="object-cover w-full h-full"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="text-2xl font-bold mb-4">{book.title}</CardTitle>
                <CardDescription className="text-lg text-muted-foreground mb-4">{book.author}</CardDescription>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {book.genres.map((genre: string, index: number) => (
                    <span 
                      key={index} 
                      className="px-3 py-1 text-sm font-medium bg-muted rounded-full"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-muted-foreground">
                  <div>Publication Year: <span className="font-normal">{book.publicationYear}</span></div>
                  <div>Page Count: <span className="font-normal">{book.pageCount}</span></div>
                  <div>Rating: 
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span 
                          key={star} 
                          className={`text-yellow-400 ${star <= book.rating ? '' : 'text-muted-foreground/50'}`}
                        >
                          ⭐
                        </span>
                      ))}
                    </div>
                    <span className="ml-2">{book.rating}</span>
                  </div>
                  <div>Genre: <span className="font-normal">{book.genres.join(', ')}</span></div>
                </div>
                
                <p className="text-gray-600 mb-6">{book.description}</p>
                
                <div className="flex items-center justify-between">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      // Open reader in modal or new page
                      // For now, we'll just show an alert
                      alert('Opening book reader...');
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
                    {book.title.length > 8 ? book.title.substring(0, 8) + '...' : book.title}
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className="font-medium">{book.title}</p>
                    <p className="text-sm text-muted-foreground">Chapter 3 • Page 45</p>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-primary h-2.5 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground text-right">65%</p>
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
                  {relatedBooks.map((relatedBook: any) => (
                    <div key={relatedBook.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div className="w-16 h-20 bg-gray-200 flex items-center justify-center rounded text-xs">
                        {relatedBook.title.length > 6 ? relatedBook.title.substring(0, 6) + '..' : relatedBook.title}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">{relatedBook.title}</p>
                        <p className="text-sm text-muted-foreground">{relatedBook.author}</p>
                        <div className="flex items-center space-x-1 mt-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span 
                              key={star} 
                              className={`text-yellow-400 text-xs ${star <= relatedBook.rating ? '' : 'text-muted-foreground/50'}`}
                            >
                              ⭐
                            </span>
                          ))}
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        aria-label={`Read ${relatedBook.title}`}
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