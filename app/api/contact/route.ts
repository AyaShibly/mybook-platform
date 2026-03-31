import type { NextRequest } from 'next/server'
import { created, fail, ok, serverError } from '@/lib/api-response'
import { requirePermission } from '@/lib/permissions'
import { createContactMessage, listContactMessages } from '@/services/contactService'

export async function GET(request: NextRequest) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_MESSAGES')
    if (!permissionCheck.ok) return permissionCheck.response

    const messages = await listContactMessages()
    return ok('Contact messages fetched successfully', { messages })
  } catch (error) {
    return serverError(error)
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      name?: string
      email?: string
      subject?: string
      message?: string
    }

    if (!body.name || !body.email || !body.subject || !body.message) {
      return fail('name, email, subject, message are required', 400, 'VALIDATION_ERROR')
    }

    const contactMessage = await createContactMessage({
      name: body.name,
      email: body.email,
      subject: body.subject,
      message: body.message,
    })

    return created('Contact message sent successfully', { contactMessage })
  } catch (error) {
    return serverError(error)
  }
}
