# Nabla Servicios - App independiente de Base44

## Instalación local

```bash
npm install
npm run dev
```

## Deploy en Vercel (gratis)

1. Sube esta carpeta a GitHub
2. Ve a vercel.com → New Project → importa tu repo
3. Vercel detecta Vite automáticamente, no necesitas configurar nada
4. Conecta tu dominio de GoDaddy en Settings → Domains

## Conectar dominio de GoDaddy

En Vercel → Settings → Domains → agrega tu dominio.
Vercel te da los registros DNS. En GoDaddy:
- Borra el registro A actual
- Agrega el registro A de Vercel: `76.76.21.21`
- Agrega el CNAME de Vercel: `cname.vercel-dns.com`

## Estructura del proyecto

```
src/
  components/        # Todos los componentes de la UI
    ui/              # Componentes shadcn (Button, etc.)
  pages/             # Páginas: Home, Servicios, Contacto, Modelo, Nosotros
  Layout.jsx         # Navbar + Footer wrapper
  main.jsx           # Router principal
  utils.js           # createPageUrl y utilidades
  index.css          # Estilos globales + variables shadcn
```

## Sin Base44, sin costos mensuales

Este proyecto NO usa:
- ❌ @base44/sdk
- ❌ @base44/vite-plugin
- ❌ Ningún servicio externo de pago

Solo React + Vite + Tailwind + shadcn/ui. Hosteable gratis en Vercel o Netlify.
