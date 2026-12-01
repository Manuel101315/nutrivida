import { supabase } from '@/lib/supabase'
import ContactForm from './ContactForm'

export const dynamic = 'force-dynamic'

export default async function Home() {
  const { data } = await supabase.from('content').select('key,value')
  const rows = (data ?? []) as { key: string; value: string }[]
  const c: Record<string, string> = Object.fromEntries(rows.map((r) => [r.key, r.value]))

  const wa = `https://wa.me/${c.whatsapp ?? ''}?text=${encodeURIComponent(
    'Hola, quiero agendar una consulta'
  )}`

  const socials = [
    { name: 'Instagram', url: c.instagram },
    { name: 'Facebook', url: c.facebook },
    { name: 'TikTok', url: c.tiktok },
  ].filter((s) => s.url)

  return (
    <main>
      {/* MENÚ FIJO */}
      <header className="fixed inset-x-0 top-0 z-40 border-b border-sage/10 bg-cream/90 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#inicio" className="font-title text-xl font-bold text-sage">
            {c.brand_name}
          </a>
          <div className="hidden gap-6 text-sm font-medium md:flex">
            <a href="#inicio">Inicio</a>
            <a href="#servicios">Servicios</a>
            <a href="#beneficios">Beneficios</a>
            <a href="#contacto">Contacto</a>
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white"
          >
            WhatsApp
          </a>
        </nav>
      </header>

      {/* INICIO */}
      <section id="inicio" className="px-6 pb-20 pt-32">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="font-title text-4xl font-bold leading-tight text-sage md:text-5xl">
              {c.hero_title}
            </h1>
            <p className="mt-5 text-lg text-gray-700">{c.hero_subtitle}</p>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[44px] items-center rounded-full bg-accent px-8 py-4 font-semibold text-white shadow transition hover:opacity-90"
            >
              {c.hero_button}
            </a>
          </div>
          {c.hero_image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={c.hero_image}
              alt={c.brand_name}
              className="h-72 w-full rounded-3xl object-cover shadow-lg md:h-96"
            />
          ) : (
            <div className="flex h-72 items-center justify-center rounded-3xl bg-sage/10 text-center text-sage md:h-96">
              Sube tu foto principal desde /admin
            </div>
          )}
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="bg-white px-6 py-20">
        <h2 className="mb-12 text-center font-title text-3xl font-bold text-sage">{c.services_title}</h2>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="rounded-2xl border border-sage/10 bg-cream p-8 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sage text-xl font-bold text-white">
                {n}
              </div>
              <h3 className="font-title text-xl font-semibold text-sage">{c[`service_${n}_title`]}</h3>
              <p className="mt-3 text-gray-700">{c[`service_${n}_text`]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios" className="px-6 py-20">
        <h2 className="mb-12 text-center font-title text-3xl font-bold text-sage">{c.benefits_title}</h2>
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-2xl text-accent">✔</p>
              <h3 className="mt-2 font-title text-lg font-semibold">{c[`benefit_${n}_title`]}</h3>
              <p className="mt-2 text-gray-700">{c[`benefit_${n}_text`]}</p>
            </div>
          ))}
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {[1, 2].map((n) => (
            <blockquote key={n} className="rounded-2xl border-l-4 border-accent bg-white p-6 shadow-sm">
              <p className="italic text-gray-700">“{c[`testimonial_${n}_text`]}”</p>
              <footer className="mt-3 font-semibold text-sage">{c[`testimonial_${n}_name`]}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-title text-3xl font-bold text-sage">{c.contact_title}</h2>
            <p className="mt-4 text-gray-700">{c.contact_text}</p>
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-green-500 px-6 py-3 font-semibold text-white"
            >
              Escríbeme por WhatsApp
            </a>
            {c.email_display && <p className="mt-6 text-gray-700">✉ {c.email_display}</p>}
            {socials.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-sage px-4 py-2 text-sm font-medium text-sage hover:bg-sage hover:text-white"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            )}
          </div>
          <ContactForm accessKey={c.web3forms_key ?? ''} />
        </div>
      </section>

      {/* PIE DE PÁGINA */}
      <footer className="px-6 py-8 text-center text-sm text-gray-600">{c.footer_text}</footer>

      {/* BOTÓN FLOTANTE DE WHATSAPP */}
      <a
        href={wa}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir WhatsApp"
        className="fixed bottom-5 right-5 z-50 rounded-full bg-green-500 px-5 py-3 font-bold text-white shadow-lg"
      >
        WhatsApp
      </a>
    </main>
  )
}
