import { db } from '@/lib/db'

export async function getPageContent(page: string) {
  return db.pageContent.findUnique({ where: { page } })
}

export async function listPageContents() {
  return db.pageContent.findMany({ orderBy: { page: 'asc' } })
}

export async function upsertPageContent(input: { page: string; title: string; content: string }) {
  return db.pageContent.upsert({
    where: { page: input.page },
    update: {
      title: input.title,
      content: input.content,
    },
    create: {
      page: input.page,
      title: input.title,
      content: input.content,
    },
  })
}
