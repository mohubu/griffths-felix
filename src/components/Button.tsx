import { ReactNode, ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { motion, HTMLMotionProps } from 'framer-motion'

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'outline'
  to?: string
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick' | 'type' | 'disabled' | 'className' | 'style' | 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration' | 'onDragStart' | 'onDrag' | 'onDragEnd'>

export default function Button({
  variant = 'primary',
  to,
  children,
  className = '',
  style,
  onClick,
  disabled,
  type = 'button',
}: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-none font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const variants = {
    primary: 'bg-brand text-white hover:bg-brand-dark focus:ring-brand',
    secondary: 'bg-gray-700 text-white hover:bg-gray-800 focus:ring-gray-700',
    outline: 'border-2 border-brand text-brand hover:bg-brand hover:text-white focus:ring-brand',
  }

  const classes = `${baseStyles} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} style={style}>
        {children}
      </Link>
    )
  }

  const motionProps: HTMLMotionProps<'button'> = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    className: classes,
    style,
    onClick,
    disabled,
    type,
  }

  return (
    <motion.button {...motionProps}>
      {children}
    </motion.button>
  )
}
