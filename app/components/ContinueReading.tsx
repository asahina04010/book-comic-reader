import { BookCard } from '@/app/components/BookCard';
import { ComicCard } from '@/app/components/ComicCard';

interface ContinueReadingProps {
  items: Array<any>;
}

export const ContinueReading = ({ items }: ContinueReadingProps) => {
  if (!items || items.length === 0) {
    return <div className="text-center py-8">No recent activity</div>;
  }

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4">Continue Reading</h2>
      <div className="flex space-x-4 overflow-x-auto py-2">
        {items.slice(0, 6).map((item: any) => (
          <div key={item.id} className="flex-shrink-0 w-64">
            {item.type === 'book' ? (
              <BookCard book={item} />
            ) : (
              <ComicCard comic={item} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};