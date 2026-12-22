import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // La dirección de prueba pasa a la definitiva, conservando la ruta.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'ascensoresdelsurobras.vercel.app' }],
        destination: 'https://obras.ascensoresdelsur.com.ar/:path*',
        permanent: true,
      },
      { source: '/nosotros', destination: '/', permanent: true },
      { source: '/servicios', destination: '/', permanent: true },
      { source: '/certificaciones', destination: '/', permanent: true },
      { source: '/productos', destination: '/', permanent: true },
      { source: '/soluciones', destination: '/', permanent: true },
      { source: '/trabajos', destination: '/#obras', permanent: true },
      { source: '/contacto', destination: '/?hablemos=1', permanent: true },
      { source: '/trabajos/bolivar-n-2319-mar-del-plata', destination: '/trabajos/bolivar-n-2357-hotel-fatsa', permanent: true },
      { source: '/trabajos/club-espanol-villa-gesell', destination: '/#obras', permanent: false },
      { source: '/trabajos/paracas-n-285', destination: '/#obras', permanent: false },
    ]
  },
}

export default nextConfig
