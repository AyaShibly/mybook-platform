import { db } from '@/lib/db'

export async function createContactMessage(input: {
  name: string
  email: string
  subject: string
  message: string
}) {
  return db.contactMessage.create({
    data: {
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      subject: input.subject.trim(),
      message: input.message.trim(),
    },
  })
}

export async function listContactMessages() {
  return db.contactMessage.findMany({ orderBy: { id: 'desc' } })
}
