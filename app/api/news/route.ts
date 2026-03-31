import type { NextRequest } from 'next/server'
import { created, fail, ok, serverError } from '@/lib/api-response'
import { safeNumber } from '@/lib/utils'
import { createNews, listNews } from '@/services/newsService'
import { requirePermission } from '@/lib/permissions'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams

    const result = await listNews({
      search: searchParams.get('search') ?? undefined,
      page: safeNumber(searchParams.get('page'), 1),
      limit: safeNumber(searchParams.get('limit'), 10),
    })

    return ok('News fetched successfully', result, {
      page: result.page,
      limit: result.limit,
      total: result.total,
      totalPages: result.totalPages,
    })
  } catch (error) {
    return serverError(error)
  }
}

export async function POST(request: NextRequest) {
  try {
    const permissionCheck = await requirePermission(request, 'MANAGE_NEWS')
    if (!permissionCheck.ok) return permissionCheck.response

    const body = (await request.json()) as { title?: string; content?: string; image?: string }

    if (!body.title || !body.content || !body.image) {
      return fail('title, content, image are required', 400, 'VALIDATION_ERROR')
    }

    const news = await createNews({
      title: body.title,
      content: body.content,
      image: body.image,
    })

    return created('News created successfully', { news })
  } catch (error) {
    return serverError(error)
  }
}
