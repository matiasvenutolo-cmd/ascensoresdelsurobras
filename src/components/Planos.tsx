'use client'

import { useEffect, useRef } from 'react'

type Opciones = { theme?: 'dark' | 'light' | 'paper'; fit?: 'cover' | 'contain'; crop?: 'sheet' }

/** Planos técnicos que se dibujan solos (hojas de pasadizo, claro superior, sala de máquinas, puertas). Decorativo. */
export function Planos({ className, ...opciones }: Opciones & { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { theme, fit, crop } = opciones

  useEffect(() => {
    let bp: { destroy: () => void } | undefined
    let vivo = true
    import('@/lib/adsPlanos').then(({ mountPlanos }) => {
      if (vivo && ref.current) bp = mountPlanos(ref.current, { theme, fit, crop })
    })
    return () => {
      vivo = false
      bp?.destroy()
    }
  }, [theme, fit, crop])

  return <div ref={ref} className={className} aria-hidden="true" />
}
