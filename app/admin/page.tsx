'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Admin() {
  const [logged, setLogged] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fields, setFields] = useState<Record<string, string>>({})
  const [msg, setMsg] = useState('')

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setLogged(!!data.session))
  }, [])

  useEffect(() => {
    if (!logged) return
    supabase
      .from('content')
      .select('key,value')
      .order('key')
      .then(({ data }) => {
        const rows = (data ?? []) as { key: string; value: string }[]
        setFields(Object.fromEntries(rows.map((r) => [r.key, r.value])))
      })
  }, [logged])

  async function login() {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setMsg('Datos incorrectos')
    else {
      setMsg('')
      setLogged(true)
    }
  }

  async function save() {
    const rows = Object.entries(fields).map(([key, value]) => ({ key, value }))
    const { error } = await supabase.from('content').upsert(rows)
    setMsg(error ? 'Error al guardar' : '✅ Cambios guardados')
  }

  async function upload(key: string, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setMsg('Subiendo imagen...')
    const ext = file.name.split('.').pop()
    const { data, error } = await supabase.storage
      .from('fotos')
      .upload(`${key}-${Date.now()}.${ext}`, file)
    if (error || !data) {
      setMsg('Error al subir la imagen')
      return
    }
    const url = supabase.storage.from('fotos').getPublicUrl(data.path).data.publicUrl
    setFields((f) => ({ ...f, [key]: url }))
    await supabase.from('content').upsert({ key, value: url })
    setMsg('✅ Imagen subida y guardada')
  }

  if (!logged) {
    return (
      <div className="mx-auto mt-24 max-w-sm space-y-3 p-6">
        <h1 className="font-title text-2xl font-bold">Acceso administrador</h1>
        <input
          className="w-full rounded border p-2"
          placeholder="Correo"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="w-full rounded border p-2"
          type="password"
          placeholder="Contraseña"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={login} className="w-full rounded bg-sage p-2 text-white">
          Entrar
        </button>
        <p>{msg}</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4 p-6">
      <h1 className="font-title text-2xl font-bold">Editar contenido</h1>
      <p className="text-sm text-gray-600">
        Cada campo corresponde a un texto de la web. Edita lo que quieras y pulsa Guardar.
      </p>
      {Object.entries(fields).map(([key, value]) => (
        <label key={key} className="block">
          <span className="text-sm font-semibold">{key}</span>
          <textarea
            className="w-full rounded border p-2"
            value={value}
            onChange={(e) => setFields({ ...fields, [key]: e.target.value })}
          />
          {key.endsWith('_image') && (
            <input type="file" accept="image/*" className="mt-1 text-sm" onChange={(e) => upload(key, e)} />
          )}
        </label>
      ))}
      <div className="flex items-center gap-3">
        <button onClick={save} className="rounded bg-accent px-6 py-3 font-semibold text-white">
          Guardar cambios
        </button>
        <button
          onClick={() => {
            supabase.auth.signOut()
            setLogged(false)
          }}
          className="underline"
        >
          Cerrar sesión
        </button>
      </div>
      <p>{msg}</p>
    </div>
  )
}
