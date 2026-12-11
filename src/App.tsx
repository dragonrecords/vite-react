import { useState, type FormEvent } from 'react'
import { supabase, supabaseConfigError } from './lib/supabase'

const DEPARTAMENTOS = [
  'Capital', 'General Alvear', 'Godoy Cruz', 'Guaymallén', 'Junín', 'La Paz',
  'Las Heras', 'Lavalle', 'Luján de Cuyo', 'Maipú', 'Malargüe', 'Rivadavia',
  'San Carlos', 'San Martín', 'San Rafael', 'Santa Rosa', 'Tunuyán', 'Tupungato'
] as const

const GENEROS = ['Masculino', 'Femenino', 'Otro', 'Prefiero no decir'] as const

type Estado = 'idle' | 'loading' | 'success' | 'error'

export default function App() {
  const [estado, setEstado] = useState<Estado>('idle')
  const [mensaje, setMensaje] = useState('')

  if (supabaseConfigError) {
    return (
      <main>
        <p className="eyebrow">
          <span className="triangle">▲</span> Configuración
        </p>
        <h1 className="title">Falta configuración</h1>
        <div className="notice notice-err" role="alert">
          <span className="notice-mark">!</span>
          <span>{supabaseConfigError}</span>
        </div>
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
    <main>
      <p className="eyebrow">
        <span className="triangle">▲</span> Formulario
      </p>
      <h1 className="title">Registro</h1>
      <p className="subtitle">Completá tus datos para sumarte.</p>

      {estado === 'success' && (
        <div className="notice notice-ok" role="status">
          <span className="notice-mark">✓</span>
          <span>{mensaje}</span>
        </div>
      )}

      {estado === 'error' && (
        <div className="notice notice-err" role="alert">
          <span className="notice-mark">!</span>
          <span>{mensaje}</span>
        </div>
      )}

      <form className="card" onSubmit={handleSubmit} onInput={limpiarMensaje} noValidate>
        <div className="fields">
          <label className="field">
            <span className="label">Nombre</span>
            <input className="input" name="nombre" autoComplete="given-name" required />
          </label>

          <label className="field">
            <span className="label">Apellido</span>
            <input className="input" name="apellido" autoComplete="family-name" required />
          </label>

          <label className="field">
            <span className="label">Género</span>
            <select className="select" name="genero" required defaultValue="">
              <option value="" disabled>Seleccioná…</option>
              {GENEROS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </label>

          <label className="field">
            <span className="label">Teléfono</span>
            <input className="input" name="telefono" type="tel" autoComplete="tel" required />
          </label>

          <label className="field">
            <span className="label">Correo electrónico</span>
            <input className="input" name="email" type="email" autoComplete="email" required />
          </label>

          <label className="field">
            <span className="label">Edad</span>
            <input className="input" name="edad" type="number" min="0" max="120" step="1" required />
          </label>

          <label className="field">
            <span className="label">Departamento</span>
            <select className="select" name="departamento" required defaultValue="">
              <option value="" disabled>Seleccioná…</option>
              {DEPARTAMENTOS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>

          <button className="button" type="submit" disabled={estado === 'loading'}>
            {estado === 'loading' ? 'Guardando…' : 'Registrarse'}
          </button>
        </div>
      </form>

      <p className="footer">Los datos se almacenan en Supabase</p>
    </main>
  )
}
