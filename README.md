# NutriVida Studio

Landing page de una sola página (Inicio, Servicios, Beneficios y Contacto) con panel de administración.

**Tecnología:** Next.js + Tailwind CSS + Supabase, publicada con Vercel.

## Cómo funciona

- El diseño vive en este repositorio.
- Los textos e imágenes viven en Supabase (tabla `content` y bucket `fotos`).
- El administrador entra a `/admin`, edita y guarda; la web se actualiza al instante.

## Configuración

1. Ejecuta `supabase/setup.sql` en el SQL Editor de Supabase.
2. Crea el usuario administrador en Supabase (Authentication > Users) y desactiva el registro público.
3. En Vercel, agrega las variables de entorno `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` (ver `.env.example`).
4. En `/admin`, cambia `whatsapp`, redes sociales y `web3forms_key`.
