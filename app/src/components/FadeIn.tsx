import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion'

type FadeInProps = HTMLMotionProps<'div'> & {
  delay?: number
  /** Décalage vertical initial (px) */
  y?: number
}

export function FadeIn({
  children,
  className,
  delay = 0,
  y = 22,
  ...rest
}: FadeInProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? undefined : { opacity: 0, y }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-48px 0px -12% 0px' }}
      transition={{
        duration: reduce ? 0 : 0.5,
        delay: reduce ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
