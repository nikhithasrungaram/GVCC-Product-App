# GVCC Product App - Backend

## Description

This is the backend for GVCC Product App using Node.js, Express, and SQLite.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm run dev
```

3. Server runs on:

```
http://localhost:5000
```

## API Routes

### Products

* `GET /api/products` - List all products (supports `search` and `page` query params)
* `GET /api/products/:id` - Get product details by ID

### Enquiries

* `POST /api/enquiries` - Submit an enquiry
* `GET /api/enquiries` - List all enquiries (admin)

## Database

SQLite database located at `database.db`.
Tables: `products`, `enquiries`.
