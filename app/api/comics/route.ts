import { NextResponse } from 'next/server';

// Mock data for comics
const mockComics = [
  {
    id: 1,
    title: "Watchmen",
    author: "Alan Moore",
    coverImage: "/images/comic1.jpg",
    rating: 4.9,
    genres: "Superhero,Dystopian", // Changed to comma-separated string
    publicationYear: 1986,
    pageCount: 416,
    description: "A groundbreaking superhero graphic novel."
  },
  {
    id: 2,
    title: "Maus",
    author: "Art Spiegelman",
    coverImage: "/images/comic2.jpg",
    rating: 4.8,
    genres: "Historical,Biography",
    publicationYear: 1991,
    pageCount: 296,
    description: "A graphic novel about the Holocaust."
  },
  {
    id: 3,
    title: "Sandman",
    author: "Neil Gaiman",
    coverImage: "/images/comic3.jpg",
    rating: 4.7,
    genres: "Fantasy,Horror",
    publicationYear: 1989,
    pageCount: 256,
    description: "A fantasy comic series about Dream, one of the Endless."
  },
  {
    id: 4,
    title: "Attack on Titan",
    author: "Hajime Isayama",
    coverImage: "/images/comic4.jpg",
    rating: 4.8,
    genres: "Action,Dark Fantasy",
    publicationYear: 2009,
    pageCount: 300,
    description: "A manga about humanity's struggle against Titans."
  },
  {
    id: 5,
    title: "Saga",
    author: "Brian K. Vaughan",
    coverImage: "/images/comic5.jpg",
    rating: 4.9,
    genres: "Science Fiction,Fantasy",
    publicationYear: 2012,
    pageCount: 128,
    description: "An epic space opera/fantasy comic series."
  }
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const genre = searchParams.get('genre');
  const search = searchParams.get('search');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');

  let filteredComics = mockComics;

  if (genre) {
    filteredComics = filteredComics.filter(comic => 
      comic.genres.toLowerCase().includes(genre.toLowerCase())
    );
  }

  if (search) {
    const searchLower = search.toLowerCase();
    filteredComics = filteredComics.filter(comic => 
      comic.title.toLowerCase().includes(searchLower) || 
      comic.author.toLowerCase().includes(searchLower)
    );
  }

  // Pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedComics = filteredComics.slice(startIndex, endIndex);

  return NextResponse.json({
    comics: paginatedComics,
    total: filteredComics.length,
    page,
    limit,
    totalPages: Math.ceil(filteredComics.length / limit)
  });
}

export async function POST(request: Request) {
  // For creating a new comic (admin functionality)
  const body = await request.json();
  // In a real app, you'd save to database
  const newComic = {
    id: Date.now(),
    ...body
  };
  return NextResponse.json(newComic, { status: 201 });
}