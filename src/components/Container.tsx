import type { ElementType, ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  as?: ElementType
  className?: string
}

/**
 * Centers content within the site's max content width and applies
 * consistent horizontal gutters across all breakpoints.
 */
export default function Container({ children, as: Tag = 'div', className = '' }: ContainerProps) {
  return (
    <Tag className={`mx-auto w-full max-w-container px-6 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </Tag>
  )
}
