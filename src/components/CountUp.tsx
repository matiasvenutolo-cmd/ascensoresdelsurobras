'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Cuenta desde 0 hasta el número cuando entra en pantalla. Si el valor es texto
 * (ej. "600 y 750"), cuenta hasta el número más alto y al final muestra el texto.
 *
 * Siempre termina en el valor real: el HTML ya lo trae (buscadores, sin JS), y si el
 * número quedó arriba de la pantalla (se llegó con scroll rápido o con un link a una
 * sección) se muestra directo, sin animar.
 */
export function CountUp({ value, duration = 1400 }: { value: number | string; duration?: number }) {
  const target = typeof value === 'number' ? value : Math.max(...(String(value).match(/\d+/g) ?? ['0']).map(Number))
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState<number | string>(value)

  useEffect(() => {
    const el = ref.current
    if (!el || !target || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    let started = false
    const start = () => {
      if (started) return
      started = true
      cleanup()
      const t0 = performance.now()
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration)
        if (p < 1) {
          setShown(Math.round(target * (1 - Math.pow(1 - p, 3))))
          raf = requestAnimationFrame(tick)
        } else {
          setShown(value)
        }
      }
      raf = requestAnimationFrame(tick)
    }
    const check = () => {
      const r = el.getBoundingClientRect()
      if (r.bottom < 0) {
        // Ya quedó arriba sin haberse visto: valor final, sin animación.
        started = true
        cleanup()
        setShown(value)
      } else if (r.top < window.innerHeight * 0.92) {
        start()
      }
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && start(), { threshold: 0 })
    const cleanup = () => {
      io.disconnect()
      window.removeEventListener('scroll', check)
    }

    const r = el.getBoundingClientRect()
    if (r.bottom < 0) return // arriba de la pantalla al cargar: queda el valor real
    setShown(0)
    io.observe(el)
    window.addEventListener('scroll', check, { passive: true })
    check()

    return () => {
      cleanup()
      cancelAnimationFrame(raf)
    }
  }, [target, value, duration])

  return <span ref={ref}>{shown}</span>
}
