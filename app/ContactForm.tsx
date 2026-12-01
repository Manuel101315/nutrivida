'use client'
import { useState } from 'react'

export default function ContactForm({ accessKey }: { accessKey: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!accessKey) {
      setStatus('error')
      return
    }
    setStatus('sending')
    const form = e.currentTarget
    const data = new FormData(form)
    data.append('access_key', accessKey)
    data.append('subject', 'Nuevo mensaje desde la web NutriVida Studio')
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const json = await res.json()
      if (json.success) {
        setStatus('ok')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const input = 'w-full rounded-xl border border-gray-200 bg-white p-3 text-base outline-none focus:border-sage'

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input name="name" required placeholder="Tu nombre" className={input} />
      <input name="contact" required placeholder="Teléfono o correo" className={input} />
      <textarea name="message" required rows={4} placeholder="¿En qué te puedo ayudar?" className={input} />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="min-h-[44px] w-full rounded-full bg-accent px-6 py-3 font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
      </button>
      {status === 'ok' && <p className="text-sage">¡Gracias! Te responderé en menos de 24 horas.</p>}
      {status === 'error' && <p className="text-red-600">No se pudo enviar. Escríbeme por WhatsApp.</p>}
    </form>
  )
}
