# Prisma Setup

This directory contains the Prisma ORM configuration for the Book & Comic Reader platform.

## Current Setup
- **Database**: SQLite (dev.db file will be created in project root)
- **Provider**: sqlite
- **Models**: User, Book, LibraryItem, ReadLaterItem, ReadingHistoryItem

## Commands

### Generate Prisma Client
```bash
npx prisma generate
```

### Push Schema to Database (creates tables)
```bash
npx prisma db push
```

### View Database (SQLite Studio recommended)
```bash
# For SQLite, you can use any SQLite viewer
# The database file will be: ./dev.db
```

### Reset Database (development only)
```bash
npx prisma migrate reset
```

## Models Overview

### User
- Authentication user profile
- Relations to library, read later, and history items

### Book
- Represents both books and comics (type field distinguishes)
- Contains metadata like title, author, cover image, ratings, etc.

### LibraryItem
- User's saved books/comics
- Unique constraint prevents duplicates

### ReadLaterItem
- User's "read later" list
- Unique constraint prevents duplicates

### ReadingHistoryItem
- Tracks reading progress (0-100 percentage)
- Timestamp for when reading occurred

## Migration Notes
For production deployment with PostgreSQL/MySQL:
1. Change the datasource provider in schema.prisma
2. Update the URL to point to your database
3. Use `npx prisma migrate dev` instead of `db push` for production workflows