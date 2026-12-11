'use client'

import { useState } from 'react'
import { registrarUsuario } from './actions/registrar'

const DEPARTAMENTOS = [
  'Capital', 'General Alvear', 'Godoy Cruz', 'Guaymallén', 'Junín', 'La Paz',
  'Las Heras', 'Lavalle', 'Luján de Cuyo', 'Maipú', 'Malargüe', 'Rivadavia',
  'San Carlos', 'San Martín', 'San Rafael', 'Santa Rosa', 'Tunuyán', 'Tupungato'
] as const

const GENEROS = ['Masculino', 'Femenino', 'Otro', 'Prefiero no decir'] as const

export default function RegistroPage() {
  const [estado, setEstado] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [mensaje, setMensaje] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setEstado('loading')
    setMensaje('')

    const formData = new FormData(e.currentTarget)
    const nombre = formData.get('nombre') as string
    const apellido = formData.get('apellido') as string
    const genero = formData.get('genero') as string
    const telefono = formData.get('telefono') as string
    const email = formData.get('email') as string
    const edad = Number(formData.get('edad'))
    const departamento = formData.get('departamento') as string

    if (!nombre || !apellido || !genero || !telefono || !email || !departamento) {
      setEstado('error')
      setMensaje('Completá todos los campos obligatorios')
      setEstado('idle')
      return
    }

    if (!/^\d+$/.test(String(edad)) || edad < 0 || edad > 120) {
      setEstado('error')
      setMensaje('Edad inválida')
      setEstado('idle')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEstado('error')
      setMensaje('Email inválido')
      setEstado('idle')
      return
    }

    const resultado = await registrarUsuario({
      nombre,
      apellido,
      genero: genero as typeof GENEROS[number],
      telefono,
      email,
      edad,
      departamento: departamento as typeof DEPARTAMENTOS[number],
    })

    if (resultado.ok) {
      setEstado('success')
      setMensaje('Bienvenido/a a las fuerzas del Joni')
      ;(e.currentTarget as HTMLFormElement).reset()
    } else {
      setEstado('error')
      setMensaje(resultado.error || 'Error al guardar el registro')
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
