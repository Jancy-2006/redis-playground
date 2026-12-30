# Redis Playground

## Overview
A Redis setup project using Redis Cloud, Node.js, TypeScript, and ioredis.

## Technologies Used
- Redis Cloud
- Node.js
- TypeScript
- ioredis
- dotenv

## Features
- Redis Cloud connection
- PING connection test
- SET and GET operations
- Environment variable configuration

## Run Locally

1. Install dependencies:
   `npm install`

2. Create a `.env` file with your Redis Cloud URL:
   `REDIS_CLOUD_URL="your-redis-url"`

3. Run the connection test:
   `npx tsx src/check-redis.ts`

## Security
Redis credentials are stored in `.env` and excluded using `.gitignore`.