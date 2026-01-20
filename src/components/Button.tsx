import { ReactNode, ButtonHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { motion, MotionProps } from 'framer-motion'

// Exclude animation-related props that conflict with Framer Motion
type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration'> & {
  variant?: 'primary' | 'secondary' | 'outline'
  to?: string
  children: ReactNode
  style?: React.CSSProperties
}

export default function Button({
  variant = 'primary',
  to,
  children,
  className = '',
  style,
  ...props
}: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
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

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
      style={style}
      {...(props as MotionProps)}
    >
      {children}
    </motion.button>
  )
}
