import { NextResponse } from 'next/server'
import type { ApiErrorPayload, ApiResponse, ApiSuccess, PaginationMeta } from '@/types/api'

export function ok<T>(message: string, data: T, meta?: PaginationMeta) {
  const body: ApiSuccess<T> = { success: true, message, data, meta }
  return NextResponse.json<ApiResponse<T>>(body, { status: 200 })
}

export function created<T>(message: string, data: T) {
  const body: ApiSuccess<T> = { success: true, message, data }
  return NextResponse.json<ApiResponse<T>>(body, { status: 201 })
}

export function fail(message: string, status = 400, errorCode?: string, details?: unknown) {
  const body: ApiErrorPayload = { success: false, message, errorCode, details }
  return NextResponse.json(body, { status })
}

export function serverError(details?: unknown) {
  const errorCode =
    details && typeof details === 'object' && 'code' in details
      ? String((details as { code?: string }).code ?? '')
      : ''

  if (errorCode === 'P2031') {
    return fail(
      'MongoDB replica set is required for Prisma write operations. Please enable replica set mode for your local MongoDB.',
      500,
      'MONGODB_REPLICA_SET_REQUIRED',
    )
  }

  return fail('Internal server error', 500, 'SERVER_ERROR', details)
}
