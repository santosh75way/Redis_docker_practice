# Redis_TS

A modern, fast RESTful API built with **Node.js, Express, TypeScript, MongoDB**, and **Redis** caching — showcasing **13 Redis data structures** with strict Zod validation and a clean modular architecture.

## Features

- **TypeScript**: Fully typed schemas, controllers, and services.
- **13 Redis Data Structures**: Strings, Hashes, Lists, Sets, Sorted Sets, Streams, Bitmaps, Bitfields, HyperLogLogs, Geospatial, RedisJSON, Bloom Filters, and Time Series.
- **Zod Validation**: Every endpoint is validated via a centralized middleware with request mutation support.
- **MongoDB**: Persistent user storage with Mongoose.
- **Docker Ready**: One-command setup with `docker compose up`.

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js 20 |
| Framework | Express.js 5 |
| Language | TypeScript 5 |
| Database | MongoDB 7 (Mongoose) |
| Cache | Redis Stack (ioredis) |
| Validation | Zod 4 |
| Dev Tooling | `tsx`, `tsc` |

## Project Structure

```
src/
├── activity/          # Redis Lists – Activity Logs
├── advanced/          # RedisJSON & Bloom Filters
├── analytics/         # Bitmaps, Bitfields, HLL, Time Series
├── event/             # Redis Streams – Event Notifications
├── favorite/          # Redis Sets – Unique Favorites
├── leaderboard/       # Sorted Sets – Leaderboards
├── location/          # Geospatial – Nearby Search
├── profile/           # Redis Hashes – User Profiles
├── settings/          # Redis Strings – App Settings
├── user/              # MongoDB Users + Cache
├── shared/            # Reusable middleware & utils
│   ├── middleware/     #   validateRequest.ts
│   └── utils/         #   catchAsync.ts, cache.service.ts
├── config/            # Redis & MongoDB connections
├── types/             # Global TypeScript interfaces
├── app.ts             # Express app setup & route mounting
└── server.ts          # Entry point
```

Each module contains: `*.controller.ts`, `*.service.ts`, `*.routes.ts`, `*.dto.ts`

## Prerequisites

- [Node.js](https://nodejs.org/) v20+
- [Docker](https://www.docker.com/) & Docker Compose (recommended)
- Or manually: [MongoDB](https://www.mongodb.com/) + [Redis Stack](https://redis.io/docs/getting-started/install-stack/)

## Quick Start

### Option 1: Docker (Recommended)

```bash
# Clone and enter the project
cd Redis_TS

# Copy environment template
cp .env.example .env

# Start all services (App + MongoDB + Redis Stack)
docker compose up -d

# View logs
docker compose logs -f app
```

The API will be available at `http://localhost:5000`.  
RedisInsight UI is accessible at `http://localhost:8001`.

### Option 2: Local Development

```bash
# Install dependencies
npm install

# Create .env from example and update values for local services
cp .env.example .env
# Edit .env: MONGO_URL=mongodb://127.0.0.1:27017/redis_test, REDIS_HOST=127.0.0.1

# Start dev server with hot-reload
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `MONGO_URL` | `mongodb://mongo:27017/redis_test` | MongoDB connection string |
| `PORT` | `5000` | Server port |
| `REDIS_HOST` | `redis` | Redis hostname |
| `REDIS_PORT` | `6379` | Redis port |
| `REDIS_PASSWORD` | _(empty)_ | Redis password |
| `REDIS_PREFIX` | `v1:` | Key namespace prefix |
| `REDIS_CONNECTION_TIMEOUT` | `10000` | Connection timeout (ms) |

## API Endpoints

### Users
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/users` | Fetch all users (cached) |
| `GET` | `/api/users/:id` | Fetch user by ID (cached) |
| `POST` | `/api/users` | Create user |
| `PUT` | `/api/users/:id` | Update user |
| `DELETE` | `/api/users/:id` | Delete user |

### Settings (Strings)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/settings` | Save a setting |
| `GET` | `/api/settings/:key` | Retrieve a setting |
| `DELETE` | `/api/settings/:key` | Delete a setting |

### Profiles (Hashes)
| Method | Endpoint | Description |
|---|---|---|
| `PUT` | `/api/profiles/:userId` | Update profile fields |
| `GET` | `/api/profiles/:userId` | Get full profile |
| `DELETE` | `/api/profiles/:userId` | Delete profile |

### Activity Logs (Lists)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/activities/:userId` | Log an activity |
| `GET` | `/api/activities/:userId` | Get recent activities |
| `DELETE` | `/api/activities/:userId` | Clear activities |

### Favorites (Sets)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/favorites/:userId` | Add favorite |
| `DELETE` | `/api/favorites/:userId/:itemId` | Remove favorite |
| `GET` | `/api/favorites/:userId` | Get all favorites |
| `GET` | `/api/favorites/:userId/:itemId/check` | Check if favorited |

### Leaderboards (Sorted Sets)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/leaderboards/:boardId/players/:userId` | Update score |
| `GET` | `/api/leaderboards/:boardId/top` | Get top players |
| `GET` | `/api/leaderboards/:boardId/players/:userId/rank` | Get player rank |

### Events (Streams)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/events/:streamName` | Publish event |
| `GET` | `/api/events/:streamName` | Read events |

### Analytics (Bitmaps, Bitfields, HLL, Time Series)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/analytics/activity/:userId` | Track DAU (Bitmap) |
| `GET` | `/api/analytics/activity` | Get DAU count |
| `POST` | `/api/analytics/permissions/:userId` | Set permission bit |
| `GET` | `/api/analytics/permissions/:userId` | Get permissions |
| `POST` | `/api/analytics/pageviews` | Track page view (HLL) |
| `GET` | `/api/analytics/pageviews` | Get unique views |
| `POST` | `/api/analytics/metrics/api` | Track API hit (TS) |

### Locations (Geospatial)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/locations/:category` | Add location |
| `GET` | `/api/locations/:category/nearby` | Search nearby |

### Advanced (RedisJSON & Bloom Filters) — *Requires Redis Stack*
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/advanced/json` | Save JSON object |
| `GET` | `/api/advanced/json/:key` | Get JSON object |
| `POST` | `/api/advanced/usernames/reserve` | Reserve username |
| `GET` | `/api/advanced/usernames/:username` | Check availability |

## Docker Services

| Service | Image | Port | Purpose |
|---|---|---|---|
| `app` | Custom (Dockerfile) | `5000` | Node.js API |
| `mongo` | `mongo:7` | `27017` | MongoDB |
| `redis` | `redis/redis-stack:latest` | `6379`, `8001` | Redis + Modules + RedisInsight |

## License

ISC
