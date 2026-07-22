# URL Shortener Backend

A simple URL Shortener API built using **Node.js**, **Express.js**, and **NanoID**.

## Features

- Shortens long URLs
- Redirects to the original URL
- Generates unique short IDs
- Simple REST API

## Tech Stack

- Node.js
- Express.js
- NanoID

## Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/url-shortener-backend.git
```

2. Go to the project folder

```bash
cd url-shortener-backend
```

3. Install dependencies

```bash
npm install
```

4. Start the server

```bash
node server.js
```

The server runs on:

```
http://localhost:3000
```

## API Endpoints

### Home

```
GET /
```

Returns a welcome message.

### Shorten URL

```
POST /shorten
```

Request Body:

```json
{
  "url": "https://www.google.com"
}
```

Response:

```json
{
  "shortId": "abc123",
  "shortUrl": "http://localhost:3000/abc123"
}
```

### Redirect

```
GET /:shortId
```

Redirects to the original URL.

## Future Improvements

- Connect MongoDB
- Custom short URLs
- Click analytics
- User authentication

## Author

**Shrinivas Nakadi**