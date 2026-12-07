import { animate } from 'motion'
import { useEffect, useEffectEvent, useId, useRef } from 'react'

const orbit = {
  count: 19,
  rotationStep: 9,
  horizontalRadius: 45,
  verticalRadius: 20,
  expansion: 3.7,
  strokeWidth: 0.65,
} as const

export function BrandSymbol({
  themeLabel,
  onThemeToggle,
}: {
  themeLabel: string
  onThemeToggle: (trigger: HTMLButtonElement) => void
}) {
  const symbol = useRef<SVGSVGElement>(null)
  const lines = useRef<SVGGElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const pointerAligned = useRef(false)
  const currentAngle = useRef<number>(orbit.rotationStep)
  const alignment = useRef<{ stop: () => void } | null>(null)
  const depthGradient = useId()
  const depthMask = useId()

  useEffect(() => () => alignment.current?.stop(), [])

  function alignOrbits(targetAngle: number) {
    if (!lines.current) return
    const ellipses = lines.current.querySelectorAll('ellipse')
    alignment.current?.stop()

    const applyAngle = (angle: number) => {
      currentAngle.current = angle
      ellipses.forEach((ellipse, index) => {
        ellipse.setAttribute('transform', `rotate(${index * angle})`)
      })
    }

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyAngle(targetAngle)
      return
    }

    alignment.current = animate(currentAngle.current, targetAngle, {
      duration: 0.75,
      ease: [0.24, 0.7, 0.25, 1],
      onUpdate: applyAngle,
    })
  }

  function releasePointer(x: number, y: number) {
    if (!pointerAligned.current || !trigger.current) return

    const { left, right, top, bottom } = trigger.current.getBoundingClientRect()
    if (x >= left && x <= right && y >= top && y <= bottom) return

    pointerAligned.current = false
    alignOrbits(orbit.rotationStep)
  }

  const trackPointer = useEffectEvent((event: PointerEvent) => {
    releasePointer(event.clientX, event.clientY)
  })

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => trackPointer(event)
    window.addEventListener('pointermove', onPointerMove)
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [])

  useEffect(() => {
    if (
      !symbol.current ||
      typeof symbol.current.animate !== 'function' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return

    const animation = animate(
      symbol.current,
      { opacity: [0.7, 1] },
      {
        duration: 0.6,
        ease: 'easeOut',
      },
    )
    return () => animation.stop()
  }, [])

  return (
    <>
      <svg
        ref={symbol}
        className="brand-symbol"
        viewBox="-116 -94 232 188"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id={depthGradient}
            gradientUnits="userSpaceOnUse"
            x1="-96"
            y1="72"
            x2="82"
            y2="-50"
          >
            <stop stopColor="white" stopOpacity={0.12} />
            <stop offset="0.38" stopColor="white" stopOpacity={0.29} />
            <stop offset="0.76" stopColor="white" stopOpacity={0.57} />
            <stop offset="1" stopColor="white" stopOpacity={0.67} />
          </linearGradient>
          <mask
            id={depthMask}
            maskUnits="userSpaceOnUse"
            x="-116"
            y="-94"
            width="232"
            height="188"
          >
            <rect
              x="-116"
              y="-94"
              width="232"
              height="188"
              fill={`url(#${depthGradient})`}
            />
          </mask>
        </defs>
        <g
          ref={lines}
          stroke="currentColor"
          strokeWidth={orbit.strokeWidth}
          mask={`url(#${depthMask})`}
        >
          {Array.from({ length: orbit.count }, (_, index) => {
            const radius = orbit.horizontalRadius + index * orbit.expansion
            const scale = radius / orbit.horizontalRadius

            return (
              <ellipse
                key={index}
                rx={radius}
                ry={orbit.verticalRadius * scale}
                transform={`rotate(${index * orbit.rotationStep})`}
              />
            )
          })}
        </g>
        <circle r="3.5" fill="var(--foreground)" />
      </svg>
      <button
        ref={trigger}
        className="brand-orbit-trigger"
        type="button"
        aria-label={themeLabel}
        onPointerEnter={(event) => {
          if (
            !pointerAligned.current &&
            (event.pointerType === 'mouse' || event.pointerType === 'pen')
          ) {
            pointerAligned.current = true
            alignOrbits(0)
          }
        }}
        onPointerLeave={(event) => releasePointer(event.clientX, event.clientY)}
        onFocus={(event) => {
          if (event.currentTarget.matches(':focus-visible')) alignOrbits(0)
        }}
        onBlur={() => {
          if (!pointerAligned.current) alignOrbits(orbit.rotationStep)
        }}
        onClick={(event) => onThemeToggle(event.currentTarget)}
      />
    </>
  )
}
