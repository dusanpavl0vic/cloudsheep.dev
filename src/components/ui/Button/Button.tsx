import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'
import { cx } from '@/lib/cx'
import { styles } from './Button.styles'

interface Look {
  variant?: keyof typeof styles.variant
  size?: keyof typeof styles.size
  children: ReactNode
  className?: string
}

const look = ({ variant = 'primary', size = 'lg', className }: Omit<Look, 'children'>) =>
  cx(styles.base, styles.variant[variant], styles.size[size], className)

const isExternal = (href: string) => /^(https?:|mailto:)/.test(href)

export const ButtonLink = ({
  variant,
  size,
  className,
  href,
  children,
  ...rest
}: Look & Omit<ComponentProps<'a'>, 'href'> & { href: string }) => {
  const classes = look({ variant, size, className })
  return isExternal(href) ? (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  ) : (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  )
}

export const Button = ({
  variant,
  size,
  className,
  type = 'button',
  ...rest
}: Look & ComponentProps<'button'>) => (
  <button type={type} className={look({ variant, size, className })} {...rest} />
)
