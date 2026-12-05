'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Cuenta desde 0 hasta el número cuando entra en pantalla. Si el valor es texto
 * (ej. "600 y 750"), cuenta hasta el número más alto y al final muestra el texto.
 */
export function CountUp({ value, duration = 1400 }: { value: number | string; duration?: number }) {
  const target = typeof value === 'number' ? value : Math.max(...(String(value).match(/\d+/g) ?? ['0']).map(Number))
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState<number | string>(value)

  useEffect(() => {
    const el = ref.current
    if (!el || !target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setShown(0)
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration)
          const eased = 1 - Math.pow(1 - p, 3)
          if (p < 1) {
            setShown(Math.round(target * eased))
            raf = requestAnimationFrame(tick)
          } else {
            setShown(value)
          }
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [target, value, duration])

  return <span ref={ref}>{shown}</span>
}
