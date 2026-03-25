// Import removed as it's not used in this file

// Mock data for trending (mix of books and comics)
const mockTrending = [
  // Books
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    coverImage: "/images/book1.jpg",
    rating: 4.5,
    genres: "Classic,Fiction", // Changed to comma-separated string
    publicationYear: 1925,
    pageCount: 180,
    description: "A novel about the American Dream set in the Jazz Age.",
    type: "book"
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    coverImage: "/images/book2.jpg",
    rating: 4.8,
    genres: "Classic,Fiction",
    publicationYear: 1960,
    pageCount: 281,
    description: "A gripping tale of racial injustice and childhood innocence.",
    type: "book"
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    coverImage: "/images/book3.jpg",
    rating: 4.7,
    genres: "Dystopian,Science Fiction",
    publicationYear: 1949,
    pageCount: 328,
    description: "A dystopian social science fiction novel about totalitarianism.",
    type: "book"
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    coverImage: "/images/book4.jpg",
    rating: 4.6,
    genres: "Romance,Classic",
    publicationYear: 1813,
    pageCount: 432,
    description: "A romantic novel of manners that follows Elizabeth Bennet.",
    type: "book"
  },
  {
    id: 5,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    coverImage: "/images/book5.jpg",
    rating: 4.9,
    genres: "Fantasy,Adventure",
    publicationYear: 1937,
    pageCount: 310,
    description: "A fantasy novel about a hobbit's journey to reclaim a treasure.",
    type: "book"
  },
  // Comics
  {
    id: 6,
    title: "Watchmen",
    author: "Alan Moore",
    coverImage: "/images/comic1.jpg",
    rating: 4.9,
    genres: "Superhero,Dystopian", // Changed to comma-separated string
    publicationYear: 1986,
    pageCount: 416,
    description: "A groundbreaking superhero graphic novel.",
    type: "comic"
  },
  {
    id: 7,
    title: "Maus",
    author: "Art Spiegelman",
    coverImage: "/images/comic2.jpg",
    rating: 4.8,
    genres: "Historical,Biography",
    publicationYear: 1991,
    pageCount: 296,
    description: "A graphic novel about the Holocaust.",
    type: "comic"
  },
  {
    id: 8,
    title: "Sandman",
    author: "Neil Gaiman",
    coverImage: "/images/comic3.jpg",
    rating: 4.7,
    genres: "Fantasy,Horror",
    publicationYear: 1989,
    pageCount: 256,
    description: "A fantasy comic series about Dream, one of the Endless.",
    type: "comic"
  },
  {
    id: 9,
    title: "Attack on Titan",
    author: "Hajime Isayama",
    coverImage: "/images/comic4.jpg",
    rating: 4.8,
    genres: "Action,Dark Fantasy",
    publicationYear: 2009,
    pageCount: 300,
    description: "A manga about humanity's struggle against Titans.",
    type: "comic"
  },
  {
    id: 10,
    title: "Saga",
    author: "Brian K. Vaughan",
    coverImage: "/images/comic5.jpg",
    rating: 4.9,
    genres: "Science Fiction,Fantasy",
    publicationYear: 2012,
    pageCount: 128,
    description: "An epic space opera/fantasy comic series.",
    type: "comic"
  }
];

// Mock genres
const mockGenres = [
  "Fantasy",
  "Romance",
  "Action",
  "Manhwa",
  "Manga",
  "Classic",
  "Detective",
  "Science Fiction",
  "Dystopian",
  "Superhero",
  "Historical",
  "Biography",
  "Horror",
  "Adventure"
];

// Mock continue reading (recently accessed items)
const mockContinueReading = [
  {
    id: 11,
    title: "The Catcher in the Rye",
    author: "J.D. Salinger",
    coverImage: "/images/book6.jpg",
    rating: 4.4,
    genres: ["Classic", "Fiction"],
    publicationYear: 1951,
    pageCount: 277,
    description: "A story about teenage alienation and loss of innocence.",
    type: "book",
    progress: 65 // percentage
  },
  {
    id: 12,
    title: "Naruto",
    author: "Masashi Kishimoto",
    coverImage: "/images/comic6.jpg",
    rating: 4.7,
    genres: ["Action", "Adventure"],
    publicationYear: 1999,
    pageCount: 200,
    description: "A manga about a young ninja who seeks recognition from his peers.",
    type: "comic",
    progress: 30
  }
];

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchTrending = async () => {
  await delay(500); // simulate network delay
  return mockTrending;
};

export const fetchGenres = async () => {
  await delay(300);
  return mockGenres;
};

export const fetchContinueReading = async () => {
  await delay(400);
  return mockContinueReading;
};

export const fetchSearchResults = async (query: string) => {
  await delay(600);
  if (!query) return [];
  const lowerQuery = query.toLowerCase();
  const results = mockTrending.filter(item => 
    item.title.toLowerCase().includes(lowerQuery) || 
    item.author.toLowerCase().includes(lowerQuery) ||
    item.genres.toLowerCase().includes(lowerQuery)
  );
  return results;
};

export const fetchBookById = async (id: number) => {
  await delay(400);
  const book = mockTrending.find(item => item.id === id && item.type === 'book');
  if (!book) throw new Error('Book not found');
  return book;
};

export const fetchComicById = async (id: number) => {
  await delay(400);
  const comic = mockTrending.find(item => item.id === id && item.type === 'comic');
  if (!comic) throw new Error('Comic not found');
  return comic;
};