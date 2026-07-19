import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

interface CommonProps {
  variant?: Variant
  children: ReactNode
  className?: string
}

type LinkButtonProps = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { as?: 'a'; href: string }

type NativeButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { as: 'button' }

type ButtonProps = LinkButtonProps | NativeButtonProps

/** Primary = solid blue, Secondary = white w/ border. Slight radius, never pill. */
export default function Button(props: ButtonProps) {
  const { variant = 'primary', children, className = '' } = props
  const cls = `${variant === 'primary' ? 'btn-primary' : 'btn-secondary'} ${className}`

  if (props.as === 'button') {
    const { as: _as, variant: _v, className: _c, children: _ch, ...rest } = props
    return (
      <button className={cls} {...rest}>
        {children}
      </button>
    )
  }

  const { as: _as, variant: _v, className: _c, children: _ch, ...rest } = props
  return (
    <a className={cls} {...rest}>
      {children}
    </a>
  )
}
