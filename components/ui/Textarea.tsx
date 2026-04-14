import type { TextareaHTMLAttributes } from 'react'

export default function Textarea({ className = '', ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`form-textarea ${className}`.trim()} {...props} />
}
