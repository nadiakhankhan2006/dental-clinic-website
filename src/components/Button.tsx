import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

interface BaseProps {
  variant?: Variant
  children: ReactNode
  className?: string
}

type ButtonAsAnchor = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type ButtonProps = ButtonAsAnchor | ButtonAsButton

const base =
  'inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ease-clinical focus-visible:outline-2 focus-visible:outline-champagne'

const variants: Record<Variant, string> = {
  primary: 'bg-champagne text-dark hover:bg-taupe',
  secondary: 'border border-text/25 text-text hover:border-champagne hover:text-champagne',
}

/**
 * Shared CTA button. Renders as <a> when `href` is provided (used for
 * in-page anchors like #contact), otherwise <button>.
 */
export default function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`

  if ('href' in props && props.href) {
    return (
      <a className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
