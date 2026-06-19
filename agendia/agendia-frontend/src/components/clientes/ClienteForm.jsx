import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../ui/Input'
import Button from '../ui/Button'

export default function ClienteForm({ initialData = {}, onSave, loading }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    nombre: initialData.nombre || '',
    email: initialData.email || '',
    telefono: initialData.telefono || '',
    direccion: initialData.direccion || '',
    notas: initialData.notas || '',
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.nombre.trim()) newErrors.nombre = 'El nombre es obligatorio'
    if (!form.telefono.trim()) newErrors.telefono = 'El teléfono es obligatorio'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSave(form)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Nombre *" name="nombre" value={form.nombre} onChange={handleChange} error={errors.nombre} placeholder="Nombre del cliente" />
        <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="cliente@email.com" />
        <Input label="Teléfono *" name="telefono" value={form.telefono} onChange={handleChange} error={errors.telefono} placeholder="+52 555 123 4567" />
        <Input label="Dirección" name="direccion" value={form.direccion} onChange={handleChange} error={errors.direccion} placeholder="Dirección completa" />
      </div>
      <div>
        <label className="block text-sm font-medium text-text mb-1">Notas</label>
        <textarea
          name="notas"
          value={form.notas}
          onChange={handleChange}
          rows={4}
          className="w-full rounded-lg border border-gray-300 bg-surface px-3 py-2 text-sm text-text placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary transition-colors duration-200"
          placeholder="Notas adicionales..."
        />
      </div>
      <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
        <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancelar</Button>
        <Button type="submit" loading={loading}>Guardar</Button>
      </div>
    </form>
  )
}
