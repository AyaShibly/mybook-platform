export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiSuccess<T> {
  success: true
  message: string
  data: T
  meta?: PaginationMeta
}

export interface ApiErrorPayload {
  success: false
  message: string
  errorCode?: string
  details?: unknown
}

export type ApiResponse<T> = ApiSuccess<T> | ApiErrorPayload
