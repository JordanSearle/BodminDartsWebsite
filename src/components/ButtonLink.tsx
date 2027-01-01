import type { ReactNode } from 'react'
import { Link } from 'react-router'

interface ButtonLinkProps {
  to: string
  children: ReactNode
  variant?: 'primary' | 'light'
}

const VARIANTS = {
  primary: 'bg-heather text-white hover:bg-night',
  light: 'bg-white text-heather hover:bg-mist',
}

const ButtonLink = ({ to, children, variant = 'primary' }: ButtonLinkProps) => (
  <Link
    to={to}
    className={`inline-flex min-h-12 items-center justify-center rounded-full px-5.5 py-2 font-semibold transition-colors ${VARIANTS[variant]}`}
  >
    {children}
  </Link>
)

export default ButtonLink
