import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useIsTouch, useReducedMotion } from '../../hooks/useEnvironment'

/**
 * Card that rotates toward the cursor in real 3D space and carries a
 * pointer-tracked specular highlight. Disabled on touch and reduced motion,
 * where it degrades to a static surface with a normal hover lift.
 */
export default function TiltCard({
  children,
  className = '',
  intensity = 9,
  glare = true,
  lift = 12,
  as: Tag = 'div',
  ...rest
}) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const touch = useIsTouch()
  const inert = reduced || touch

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)

  const spring = { stiffness: 180, damping: 22, mass: 0.5 }
  const rotateX = useSpring(useTransform(py, [0, 1], [intensity, -intensity]), spring)
  const rotateY = useSpring(useTransform(px, [0, 1], [-intensity, intensity]), spring)
  const translateZ = useSpring(0, spring)

  const glareX = useTransform(px, (v) => `${v * 100}%`)
  const glareY = useTransform(py, (v) => `${v * 100}%`)

  const handleMove = (e) => {
    if (inert || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }

  const handleEnter = () => {
    if (!inert) translateZ.set(lift)
  }

  const handleLeave = () => {
    px.set(0.5)
    py.set(0.5)
    translateZ.set(0)
  }

  const MotionTag = motion[Tag] ?? motion.div

  if (inert) {
    return (
      <Tag ref={ref} className={`${className} transition-transform duration-300 ease-smooth`} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <div className="persp">
      <MotionTag
        ref={ref}
        onPointerMove={handleMove}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}
        style={{ rotateX, rotateY, translateZ, transformStyle: 'preserve-3d' }}
        className={`relative ${className}`}
        {...rest}
      >
        {children}
        {glare && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: useTransform(
                [glareX, glareY],
                ([x, y]) =>
                  `radial-gradient(340px circle at ${x} ${y}, rgba(120,190,255,0.16), rgba(139,92,246,0.07) 40%, transparent 68%)`,
              ),
            }}
          />
        )}
      </MotionTag>
    </div>
  )
}
