import { useState, type CSSProperties, type FormEvent } from 'react'
import { supabase, supabaseConfigError } from './lib/supabase'

const DEPARTAMENTOS = [
  'Capital', 'General Alvear', 'Godoy Cruz', 'Guaymallén', 'Junín', 'La Paz',
  'Las Heras', 'Lavalle', 'Luján de Cuyo', 'Maipú', 'Malargüe', 'Rivadavia',
  'San Carlos', 'San Martín', 'San Rafael', 'Santa Rosa', 'Tunuyán', 'Tupungato'
] as const

const GENEROS = ['Masculino', 'Femenino', 'Otro', 'Prefiero no decir'] as const

type Estado = 'idle' | 'loading' | 'success' | 'error'

const ESTILO_CAMPO: CSSProperties = { width: '100%', padding: '0.55rem 0.65rem' }
const ESTILO_ETIQUETA: CSSProperties = {
  display: 'block',
  marginBottom: '0.3rem',
  fontWeight: 600,
  fontSize: '0.9rem',
}

export default function App() {
  const [estado, setEstado] = useState<Estado>('idle')
  const [mensaje, setMensaje] = useState('')

  if (supabaseConfigError) {
    return (
      <main style={{ maxWidth: '520px', margin: '3rem auto', padding: '0 1rem' }}>
        <h1>Configuración pendiente</h1>
        <p
          style={{
            color: '#b91c1c',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            padding: '0.85rem',
            borderRadius: '8px',
          }}
        >
          {supabaseConfigError}
        </p>
      </main>
    )
  }

  function limpiarMensaje() {
    if (estado === 'success' || estado === 'error') {
      setEstado('idle')
      setMensaje('')
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget

    setEstado('loading')
    setMensaje('')

    const datos = new FormData(form)
    const nombre = String(datos.get('nombre') ?? '').trim()
    const apellido = String(datos.get('apellido') ?? '').trim()
    const genero = String(datos.get('genero') ?? '')
    const telefono = String(datos.get('telefono') ?? '').trim()
    const email = String(datos.get('email') ?? '').trim()
    const edadRaw = String(datos.get('edad') ?? '').trim()
    const edad = Number(edadRaw)
    const departamento = String(datos.get('departamento') ?? '')

    if (!nombre || !apellido || !genero || !telefono || !email || !departamento) {
      setEstado('error')
      setMensaje('Completá todos los campos obligatorios.')
      return
    }

    if (!edadRaw || !Number.isInteger(edad) || edad < 0 || edad > 120) {
      setEstado('error')
      setMensaje('La edad debe ser un número entero entre 0 y 120.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEstado('error')
      setMensaje('El correo electrónico no es válido.')
      return
    }

    const { error } = await supabase
      .from('registros')
      .insert([{ nombre, apellido, genero, telefono, email, edad, departamento }])

    if (error) {
      const duplicado = error.code === '23505'
      setEstado('error')
      setMensaje(
        duplicado
          ? 'Ese correo electrónico ya está registrado.'
          : `No se pudo guardar el registro: ${error.message}`,
      )
      return
    }

    form.reset()
    setEstado('success')
    setMensaje('Bienvenido/a a las fuerzas del Joni')
  }

  return (
    <main style={{ maxWidth: '520px', margin: '3rem auto', padding: '0 1rem' }}>
      <h1>Registro</h1>

      {estado === 'success' && (
        <div
          role="status"
          style={{
            color: '#15803d',
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            marginBottom: '1rem',
            padding: '0.75rem',
            borderRadius: '8px',
            fontWeight: 600,
          }}
        >
          {mensaje}
        </div>
      )}

      {estado === 'error' && (
        <div
          role="alert"
          style={{
            color: '#b91c1c',
            background: '#fef2f2',
            border: '1px solid #fecaca',
            marginBottom: '1rem',
            padding: '0.75rem',
            borderRadius: '8px',
          }}
        >
          {mensaje}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        onInput={limpiarMensaje}
        noValidate
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem',
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 4px 16px rgba(15, 23, 42, 0.06)',
        }}
      >
        <div style={{ gridColumn: 'span 2' }}>
          <label style={ESTILO_ETIQUETA} htmlFor="nombre">Nombre</label>
          <input id="nombre" name="nombre" autoComplete="given-name" required style={ESTILO_CAMPO} />
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={ESTILO_ETIQUETA} htmlFor="apellido">Apellido</label>
          <input id="apellido" name="apellido" autoComplete="family-name" required style={ESTILO_CAMPO} />
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={ESTILO_ETIQUETA} htmlFor="genero">Género</label>
          <select id="genero" name="genero" required defaultValue="" style={ESTILO_CAMPO}>
            <option value="" disabled>Seleccioná…</option>
            {GENEROS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={ESTILO_ETIQUETA} htmlFor="telefono">Teléfono</label>
          <input id="telefono" name="telefono" type="tel" autoComplete="tel" required style={ESTILO_CAMPO} />
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={ESTILO_ETIQUETA} htmlFor="email">Correo electrónico</label>
          <input id="email" name="email" type="email" autoComplete="email" required style={ESTILO_CAMPO} />
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={ESTILO_ETIQUETA} htmlFor="edad">Edad</label>
          <input id="edad" name="edad" type="number" min="0" max="120" step="1" required style={ESTILO_CAMPO} />
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={ESTILO_ETIQUETA} htmlFor="departamento">Departamento</label>
          <select id="departamento" name="departamento" required defaultValue="" style={ESTILO_CAMPO}>
            <option value="" disabled>Seleccioná…</option>
            {DEPARTAMENTOS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        <div style={{ gridColumn: 'span 2', marginTop: '0.25rem' }}>
          <button
            type="submit"
            disabled={estado === 'loading'}
            style={{
              width: '100%',
              padding: '0.75rem 1.5rem',
              background: estado === 'loading' ? '#60a5fa' : '#2563eb',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 600,
            }}
          >
            {estado === 'loading' ? 'Guardando…' : 'Registrarse'}
          </button>
        </div>
      </form>
    </main>
  )
}
