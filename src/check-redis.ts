
import 'dotenv/config'
import {Redis} from 'ioredis'

async function check(name: string, url?: string) {
  if (!url) {
    console.log(name + ': skipped')
    return
  }

  const redis = new Redis(url, {
    maxRetriesPerRequest: 1,
    connectTimeout: 5000,
  })

  try {
    const pong = await redis.ping()
    console.log(name + ': ' + pong)

    await redis.set('setup:check', 'ok')
    const value = await redis.get('setup:check')
    console.log(name + ': setup:check = ' + value)
  } finally {
    redis.disconnect()
  }
}

await check('local', process.env.REDIS_URL)
await check('cloud', process.env.REDIS_CLOUD_URL)

console.log('Redis setup check complete')

