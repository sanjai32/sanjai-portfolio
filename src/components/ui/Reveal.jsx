import { motion } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useEnvironment'

const OFFSETS = {
  up: { y: 26, x: 0 },
  down: { y: -26, x: 0 },
  left: { x: 34, y: 0 },
  right: { x: -34, y: 0 },
  none: { x: 0, y: 0 },
}

/**
 * Scroll-reveal wrapper. Every section uses this so entrance motion stays
 * consistent — and collapses to a plain fade when reduced motion is on.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  from = 'up',
  delay = 0,
  duration = 0.7,
  blur = true,
  amount = 0.25,
  className = '',
  ...rest
}) {
  const reduced = useReducedMotion()
  const offset = OFFSETS[from] ?? OFFSETS.up
  const MotionTag = motion[Tag] ?? motion.div

  if (reduced) {
    return (
      <MotionTag
        className={className}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.35 }}
        {...rest}
      >
        {children}
      </MotionTag>
    )
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, ...offset, filter: blur ? 'blur(8px)' : 'blur(0px)' }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}

/** Staggers direct children of a list. Pair with <RevealItem>. */
export function RevealGroup({ children, className = '', stagger = 0.07, delay = 0, amount = 0.15, ...rest }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduced ? 0 : stagger, delayChildren: reduced ? 0 : delay } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({ children, className = '', as: Tag = 'div', ...rest }) {
  const reduced = useReducedMotion()
  const MotionTag = motion[Tag] ?? motion.div
  return (
    <MotionTag
      className={className}
      variants={{
        hidden: reduced ? { opacity: 0 } : { opacity: 0, y: 22, filter: 'blur(6px)' },
        show: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: reduced ? 0.3 : 0.6, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
