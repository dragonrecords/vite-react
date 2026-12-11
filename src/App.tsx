import { useState } from 'react'
import { supabase } from './lib/supabase'

const DEPARTAMENTOS = [
  'Capital', 'General Alvear', 'Godoy Cruz', 'Guaymallén', 'Junín', 'La Paz',
  'Las Heras', 'Lavalle', 'Luján de Cuyo', 'Maipú', 'Malargüe', 'Rivadavia',
  'San Carlos', 'San Martín', 'San Rafael', 'Santa Rosa', 'Tunuyán', 'Tupungato'
]

const GENEROS = ['Masculino', 'Femenino', 'Otro', 'Prefiero no decir']

export default function App() {
  const [estado, setEstado] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [mensaje, setMensaje] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setEstado('loading')
    setMensaje('')

    const form = e.target as HTMLFormElement
    const nombre = (form.elements.namedItem('nombre') as HTMLInputElement).value
    const apellido = (form.elements.namedItem('apellido') as HTMLInputElement).value
    const genero = (form.elements.namedItem('genero') as HTMLSelectElement).value
    const telefono = (form.elements.namedItem('telefono') as HTMLInputElement).value
    const email = (form.elements.namedItem('email') as HTMLInputElement).value
    const edad = Number((form.elements.namedItem('edad') as HTMLInputElement).value)
    const departamento = (form.elements.namedItem('departamento') as HTMLSelectElement).value

    if (!nombre || !apellido || !genero || !telefono || !email || !departamento) {
      setEstado('error')
      setMensaje('Completá todos los campos obligatorios')
      setEstado('idle')
      return
    }

    const { error } = await supabase
      .from('registros')
      .insert([{ nombre, apellido, genero, telefono, email, edad, departamento }])

    if (error) {
      setEstado('error')
      setMensaje(error.message || 'Error al guardar el registro')
    } else {
      setEstado('success')
      setMensaje('Bienvenido/a a las fuerzas del Joni')
      ;(e.target as HTMLFormElement).reset()
    }
    setEstado('idle')
  }

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', maxWidth: '500px', margin: '3rem auto', padding: '0 1rem' }}>
      <h1>Registro</h1>

      {estado === 'success' && (
        <div style={{ color: '#16a34a', marginBottom: '1rem', padding: '0.75rem', background: '#ecfdf5', borderRadius: '6px' }}>
          {mensaje}
        </div>
      )}
      {estado === 'error' && (
        <div style={{ color: '#dc2626', marginBottom: '1rem', padding: '0.75rem', background: '#fef2f2', borderRadius: '6px' }}>
          {mensaje}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div style={{ gridColumn: 'span 2' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600 }}>Nombre</label>
          <input name="nombre" required style={{ width: '100%', padding: '0.5rem' }} />
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600 }}>Apellido</label>
          <input name="apellido" required style={{ width: '100%', padding: '0.5rem' }} />
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600 }}>Género</label>
          <select name="genero" required style={{ width: '100%', padding: '0.5rem' }}>
            <option value="">Seleccioná</option>
            {GENEROS.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600 }}>Teléfono</label>
          <input name="telefono" type="tel" required style={{ width: '100%', padding: '0.5rem' }} />
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600 }}>Correo electrónico</label>
          <input name="email" type="email" required style={{ width: '100%', padding: '0.5rem' }} />
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600 }}>Edad</label>
          <input name="edad" type="number" min="0" max="120" required style={{ width: '100%', padding: '0.5rem' }} />
        </div>

        <div style={{ gridColumn: 'span 2' }}>
          <label style={{ display: 'block', marginBottom: '0.25rem', fontWeight: 600 }}>Departamento</label>
          <select name="departamento" required style={{ width: '100%', padding: '0.5rem' }}>
            <option value="">Seleccioná</option>
            {DEPARTAMENTOS.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
        </div>

        <div style={{ gridColumn: 'span 2', marginTop: '0.5rem' }}>
          <button type="submit" disabled={estado === 'loading'} style={{ padding: '0.7rem 1.5rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem' }}>
            {estado === 'loading' ? 'Guardando...' : 'Registrarse'}
          </button>
        </div>
      </form>
    </main>
  )
}
