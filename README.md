# Book & Comic Reader Platform

A modern, responsive website for reading books and comics/manga/webtoons online.

## Technology Stack

- **Frontend**: React 18+ with Next.js 13 (App Router) + TypeScript
- **UI**: Radix UI + Tailwind CSS 3+
- **State Management**: Zustand (with persistence)
- **Data Fetching**: TanStack Query (React Query)
- **Routing**: Next.js App Router
- **Backend**: Next.js API Routes (Node.js)
- **Database**: Prisma ORM with SQLite (for development)
- **Authentication**: NextAuth.js (configured for future expansion)
- **Additional**: Embla Carousel for trending section

## Project Structure

```
book-comic-reader/
├── app/                    # Next.js app directory
│   ├── api/                # API routes
│   │   ├── books/          # Book endpoints
│   │   ├── comics/         # Comic endpoints
│   │   └── users/          # User endpoints (placeholder)
│   ├── components/         # Reusable UI components
│   ├── lib/                # Utility functions and API clients
│   ├── books/              # Book pages
│   │   ├── [id]/           # Dynamic book detail route
│   │   └── page.tsx        # Books listing page
│   ├── comics/             # Comic pages
│   │   ├── [id]/           # Dynamic comic detail route
│   │   └── page.tsx        # Comics listing page
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── public/                 # Static assets (images, etc.)
├── styles/                 # Global styles
├── prisma/                 # Prisma schema and migrations
├── package.json            # Dependencies and scripts
└── README.md               # This file
```

## Key Features Implemented

1. **Home Page** - Trending carousel, genre filters, search, continue reading
2. **Browse/Library Pages** - Grid/list views, filtering, sorting for books and comics
3. **Detail Pages** - Comprehensive info, ratings, recommendations
4. **Reader Components** 
   - Book Reader: Font size, background colors, scroll/page-turn, bookmarks, progress tracking
   - Comic Reader: Vertical/horizontal scrolling, zoom, fullscreen, auto-scroll, bookmarks
5. **User Features** 
   - Library management (save books/comics)
   - Read later list
   - Reading history with progress tracking
   - Authentication placeholder (using Zustand with persistence)
6. **Advanced Features**
   - Dark/Light mode (via Tailwind CSS)
   - PWA readiness (manifest and service worker can be added)
   - Keyboard navigation support
   - Accessibility considerations (ARIA labels, semantic HTML)
   - Responsive design (mobile-first)

## How to Run the Project

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository (if applicable)
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
# or
yarn install
```

### Environment Setup

The project uses SQLite for development via Prisma. No additional setup is required for initial run.

### Database Setup

1. Initialize Prisma (if not already done):
```bash
npx prisma generate
```

2. Push the schema to SQLite (creates the database file):
```bash
npx prisma db push
```

### Running the Application

Start the development server:

```bash
npm run dev
# or
yarn dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Building for Production

To create a production build:

```bash
npm run build
# or
yarn build
```

Then start the production server:

```bash
npm start
# or
yarn start
```

## Available Scripts

In `package.json`:

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Notes on Implementation

1. **Mock Data**: The API routes return mock data for demonstration. In a real application, these would connect to a database via Prisma.
2. **Authentication**: Currently using a simple Zustand store with localStorage persistence. For production, integrate NextAuth.js or similar.
3. **Reader Components**: The book and comic readers are implemented as modals that would be triggered from detail pages. In this implementation, we show alerts for demonstration.
4. **Styling**: Uses Tailwind CSS with a custom configuration for dark mode and responsive design.
5. **Performance**: Implements lazy loading concepts (though actual lazy loading of images would require next/image or similar in a production build).

## Future Enhancements

- Connect to real database (PostgreSQL/MySQL) via Prisma
- Implement full authentication system (JWT, OAuth)
- Add actual EPUB/PDF parsing for book reader
- Implement real commenting system
- Add WebSocket support for real-time notifications
- Enhance admin panel for content management
- Add comprehensive testing (unit, integration, E2E)
- Optimize images and implement true lazy loading
- Add multi-language support

## License

MIT
