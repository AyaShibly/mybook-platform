import fs from 'node:fs'
import path from 'node:path'
import { MongoClient } from 'mongodb'

function loadEnvFile(filePath) {
  const env = {}
  if (!fs.existsSync(filePath)) return env

  const raw = fs.readFileSync(filePath, 'utf8')
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue

    const idx = trimmed.indexOf('=')
    if (idx === -1) continue

    const key = trimmed.slice(0, idx).trim()
    let value = trimmed.slice(idx + 1).trim()

    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }

    env[key] = value
  }

  return env
}

function readDatabaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL
  const envPath = path.resolve(process.cwd(), '.env')
  const fileEnv = loadEnvFile(envPath)
  return fileEnv.DATABASE_URL
}

function warn(message) {
  console.warn(`\n[MongoDB Check] WARNING: ${message}`)
}

function ok(message) {
  console.log(`[MongoDB Check] ${message}`)
}

async function run() {
  const databaseUrl = readDatabaseUrl()

  if (!databaseUrl) {
    warn('DATABASE_URL is missing. Set it in .env before running Prisma writes.')
    process.exit(0)
  }

  let url
  try {
    url = new URL(databaseUrl)
  } catch {
    warn('DATABASE_URL is not a valid URI.')
    process.exit(0)
  }

  const replicaSetParam = url.searchParams.get('replicaSet')
  if (!replicaSetParam) {
    warn('DATABASE_URL does not include replicaSet. Recommended: ?replicaSet=rs0')
  }

  const client = new MongoClient(databaseUrl, { serverSelectionTimeoutMS: 5000 })

  try {
    await client.connect()
    const admin = client.db('admin')
    const hello = await admin.command({ hello: 1 })

    if (hello?.setName) {
      const status = hello?.isWritablePrimary ? 'writable primary' : 'connected'
      ok(`Connected to replica set "${hello.setName}" (${status}).`)
    } else {
      warn('MongoDB is reachable but not in replica set mode. Prisma writes can fail.')
      warn('Enable replication in mongod.cfg: replication.replSetName = rs0')
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    warn(`Could not verify MongoDB replica set: ${message}`)
  } finally {
    await client.close().catch(() => undefined)
  }

  process.exit(0)
}

run()
