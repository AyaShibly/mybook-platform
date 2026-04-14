import type { ComponentPropsWithoutRef } from 'react'

interface CardProps extends ComponentPropsWithoutRef<'div'> {
  muted?: boolean
}

export default function Card({ muted = false, className = '', ...props }: CardProps) {
  return <div className={`${muted ? 'surface-muted' : 'surface'} rounded-2xl p-4 ${className}`.trim()} {...props} />
}
