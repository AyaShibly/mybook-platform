import type { NextRequest } from 'next/server'
import { created, fail, ok, serverError } from '@/lib/api-response'
import { requirePermission } from '@/lib/permissions'
import { getPageContent, listPageContents, upsertPageContent } from '@/services/pageContentService'

export async function GET(request: NextRequest) {
  try {
    const page = request.nextUrl.searchParams.get('page')

    if (page) {
      const item = await getPageContent(page)
      return ok('Page content fetched successfully', { item })
    }

    const items = await listPageContents()
    return ok('All page contents fetched successfully', { items })
  } catch (error) {
    return serverError(error)
  }
}

export async function PUT(request: NextRequest) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_PAGES')
    if (!permissionCheck.ok) return permissionCheck.response

    const body = (await request.json()) as { page?: string; title?: string; content?: string }
    if (!body.page || !body.title || !body.content) {
      return fail('page, title, content are required', 400, 'VALIDATION_ERROR')
    }

    const item = await upsertPageContent({
      page: body.page,
      title: body.title,
      content: body.content,
    })

    return created('Page content saved successfully', { item })
  } catch (error) {
    return serverError(error)
  }
}
