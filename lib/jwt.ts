import jwt from 'jsonwebtoken'
import { JWT_EXPIRES_IN } from '@/lib/constants'

export interface AuthTokenPayload {
  userId: string
  email: string
  role: string
}

function getJwtSecret() {
  const secret = process.env.JWT_SECRET

  if (!secret) {
    throw new Error('JWT_SECRET is missing in environment variables')
  }

  return secret
}

export function signAuthToken(payload: AuthTokenPayload) {
  return jwt.sign(payload, getJwtSecret(), {
    expiresIn: JWT_EXPIRES_IN,
  })
}

export function verifyAuthToken(token: string): AuthTokenPayload | null {
  try {
    const decoded = jwt.verify(token, getJwtSecret())
    return decoded as AuthTokenPayload
  } catch {
    return null
  }
}
