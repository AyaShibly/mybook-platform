import type { NextRequest } from 'next/server'
import { created, fail, serverError } from '@/lib/api-response'
import { buildAuthCookie, createUserToken, hashPassword } from '@/lib/auth'
import { ROLES } from '@/lib/constants'
import { db } from '@/lib/db'
import { sanitizeText } from '@/lib/utils'
import { ensureCoreRbac } from '@/services/roleService'

interface RegisterBody {
  name?: string
  email?: string
  password?: string
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as RegisterBody
    const name = body.name ? sanitizeText(body.name) : ''
    const email = body.email ? body.email.trim().toLowerCase() : ''
    const password = body.password ?? ''

    if (!name || !email || !password) {
      return fail('Name, email, and password are required', 400, 'VALIDATION_ERROR')
    }

    if (password.length < 6) {
      return fail('Password must be at least 6 characters', 400, 'VALIDATION_ERROR')
    }

    const existingUser = await db.user.findUnique({ where: { email } })
    if (existingUser) {
      return fail('Email is already registered', 409, 'EMAIL_ALREADY_EXISTS')
    }

    const { userRole } = await ensureCoreRbac()

    const hashedPassword = await hashPassword(password)

    const user = await db.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        roleId: userRole.id,
      },
      include: { role: true },
    })

    const token = createUserToken({
      id: user.id,
      email: user.email,
      role: user.role?.name ?? ROLES.USER,
    })

    const response = created('User registered successfully', {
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
