import type { NextRequest } from 'next/server'
import { fail, ok, serverError } from '@/lib/api-response'
import { buildAuthCookie, comparePassword, createUserToken } from '@/lib/auth'
import { ROLES } from '@/lib/constants'
import { db } from '@/lib/db'

interface LoginBody {
  email?: string
  password?: string
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LoginBody
    const email = body.email ? body.email.trim().toLowerCase() : ''
    const password = body.password ?? ''

    if (!email || !password) {
      return fail('Email and password are required', 400, 'VALIDATION_ERROR')
    }

    const user = await db.user.findUnique({
      where: { email },
      include: { role: true },
    })

    if (!user) {
      return fail('Invalid email or password', 401, 'INVALID_CREDENTIALS')
    }

    const isValidPassword = await comparePassword(password, user.password)
    if (!isValidPassword) {
      return fail('Invalid email or password', 401, 'INVALID_CREDENTIALS')
    }

    const token = createUserToken({
      id: user.id,
      email: user.email,
      role: user.role?.name ?? ROLES.USER,
    })

    const response = ok('Login successful', {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role?.name ?? ROLES.USER,
      },
    })

    const authCookie = buildAuthCookie(token)
    response.cookies.set(authCookie.name, authCookie.value, authCookie.options)

    return response
  } catch (error) {
    return serverError(error)
  }
}
