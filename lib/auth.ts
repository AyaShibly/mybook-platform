import bcrypt from 'bcryptjs'
import type { NextRequest } from 'next/server'
import { cookies } from 'next/headers'
import { AUTH_COOKIE_NAME, JWT_EXPIRES_IN } from '@/lib/constants'
import { db } from '@/lib/db'
import { signAuthToken, verifyAuthToken } from '@/lib/jwt'
import type { PermissionName } from '@/types/permission'
import type { RoleName } from '@/types/role'
import { getRolePresetPermissions, normalizeRole } from '@/lib/rbac'

const DEFAULT_COOKIE_MAX_AGE = 60 * 60 * 24 * 7

function jwtExpiresInToSeconds(expiresIn: string): number {
  const match = expiresIn.match(/^(\d+)([smhd])$/)
  if (!match) return DEFAULT_COOKIE_MAX_AGE

  const value = Number(match[1])
  const unit = match[2]

  if (unit === 's') return value
  if (unit === 'm') return value * 60
  if (unit === 'h') return value * 60 * 60
  if (unit === 'd') return value * 60 * 60 * 24

  return DEFAULT_COOKIE_MAX_AGE
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12)
}

export async function comparePassword(password: string, hashedPassword: string) {
  return bcrypt.compare(password, hashedPassword)
}

export function buildAuthCookie(token: string) {
  return {
    name: AUTH_COOKIE_NAME,
    value: token,
    options: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax' as const,
      path: '/',
      maxAge: jwtExpiresInToSeconds(JWT_EXPIRES_IN),
    },
  }
}

export function extractTokenFromRequest(request: NextRequest) {
  const cookieToken = request.cookies.get(AUTH_COOKIE_NAME)?.value
  if (cookieToken) return cookieToken

  const authHeader = request.headers.get('authorization')
  if (!authHeader?.startsWith('Bearer ')) return null

  return authHeader.replace('Bearer ', '').trim()
}

export async function getCurrentUser(request: NextRequest) {
  const token = extractTokenFromRequest(request)
  return getCurrentUserFromToken(token)
}

export async function getCurrentUserFromToken(token: string | null | undefined) {
  if (!token) return null

  const payload = verifyAuthToken(token)
  if (!payload) return null

  const user = await db.user.findUnique({
    where: { id: payload.userId },
    include: {
      role: {
        include: {
          permissions: true,
        },
      },
    },
  })

  if (!user) return null

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: normalizeRole(user.role?.name ?? 'USER') as RoleName,
    permissions: Array.from(
      new Set<PermissionName>([
        ...getRolePresetPermissions(user.role?.name ?? 'USER'),
        ...((user.role?.permissions.map((permission) => permission.name) ?? []) as PermissionName[]),
      ]),
    ),
  }
}

export async function getCurrentUserFromServer() {
  const cookieStore = await cookies()
  const token = cookieStore.get(AUTH_COOKIE_NAME)?.value
  return getCurrentUserFromToken(token)
}

export function createUserToken(user: { id: string; email: string; role: string }) {
  return signAuthToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  })
}
