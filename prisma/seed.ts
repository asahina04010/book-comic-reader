import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clear existing data
  await prisma.book.deleteMany()
  await prisma.user.deleteMany()

  // Create sample books
  await prisma.book.createMany({
    data: [
      {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        coverImage: "/images/book1.jpg",
        description: "A novel about the American Dream set in the Jazz Age.",
        rating: 4.5,
        genres: "Classic,Fiction",
        publicationYear: 1925,
        pageCount: 180,
        type: "book"
      },
      {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        coverImage: "/images/book2.jpg",
        description: "A gripping tale of racial injustice and childhood innocence.",
        rating: 4.8,
        genres: "Classic,Fiction",
        publicationYear: 1960,
        pageCount: 281,
        type: "book"
      },
      {
        title: "1984",
        author: "George Orwell",
        coverImage: "/images/book3.jpg",
        description: "A dystopian social science fiction novel about totalitarianism.",
        rating: 4.7,
        genres: "Dystopian,Science Fiction",
        publicationYear: 1949,
        pageCount: 328,
        type: "book"
      },
      {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        coverImage: "/images/book4.jpg",
        description: "A romantic novel of manners that follows Elizabeth Bennet.",
        rating: 4.6,
        genres: "Romance,Classic",
        publicationYear: 1813,
        pageCount: 432,
        type: "book"
      },
      {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        coverImage: "/images/book5.jpg",
        description: "A fantasy novel about a hobbit's journey to reclaim a treasure.",
        rating: 4.9,
        genres: "Fantasy,Adventure",
        publicationYear: 1937,
        pageCount: 310,
        type: "book"
      }
    ]
  })

  // Create sample comics
  await prisma.book.createMany({
    data: [
      {
        title: "Watchmen",
        author: "Alan Moore",
        coverImage: "/images/comic1.jpg",
        description: "A groundbreaking superhero graphic novel.",
        rating: 4.9,
        genres: "Superhero,Dystopian",
        publicationYear: 1986,
        pageCount: 416,
        type: "comic"
      },
      {
        title: "Maus",
        author: "Art Spiegelman",
        coverImage: "/images/comic2.jpg",
        description: "A graphic novel about the Holocaust.",
        rating: 4.8,
        genres: "Historical,Biography",
        publicationYear: 1991,
        pageCount: 296,
        type: "comic"
      },
      {
        title: "Sandman",
        author: "Neil Gaiman",
        coverImage: "/images/comic3.jpg",
        description: "A fantasy comic series about Dream, one of the Endless.",
        rating: 4.7,
        genres: "Fantasy,Horror",
        publicationYear: 1989,
        pageCount: 256,
        type: "comic"
      },
      {
        title: "Attack on Titan",
        author: "Hajime Isayama",
        coverImage: "/images/comic4.jpg",
        description: "A manga about humanity's struggle against Titans.",
        rating: 4.8,
        genres: "Action,Dark Fantasy",
        publicationYear: 2009,
        pageCount: 300,
        type: "comic"
      },
      {
        title: "Saga",
        author: "Brian K. Vaughan",
        coverImage: "/images/comic5.jpg",
        description: "An epic space opera/fantasy comic series.",
        rating: 4.9,
        genres: "Science Fiction,Fantasy",
        publicationYear: 2012,
        pageCount: 128,
        type: "comic"
      }
    ]
  })

  // Create a sample user
  await prisma.user.create({
    data: {
      name: "Demo User",
      email: "demo@example.com"
    }
  })

  console.log("Database seeded successfully")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })