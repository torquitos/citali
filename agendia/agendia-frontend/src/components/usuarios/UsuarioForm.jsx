import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../ui/Input'
import Select from '../ui/Select'
import Button from '../ui/Button'
import { ROLES } from '../../utils/constants'
import { getRoleLabel } from '../../utils/roles'

const roleOptions = Object.values(ROLES).map((r) => ({ value: r, label: getRoleLabel(r) }))

export default function UsuarioForm({ initialData, onSave, loading }) {
  const navigate = useNavigate()
  const isNew = !initialData

  const [form, setForm] = useState({
    nombre: initialData?.nombre || '',
    email: initialData?.email || '',
    password: '',
    rol: initialData?.rol || '',
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }))
  }

  const validate = () => {
    const errs = {}
    if (!form.nombre.trim()) errs.nombre = 'El nombre es obligatorio'
    if (!form.email.trim()) errs.email = 'El email es obligatorio'
    if (isNew && !form.password) errs.password = 'La contraseña es obligatoria'
    if (!form.rol) errs.rol = 'Selecciona un rol'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const payload = { ...form }
    if (!isNew) delete payload.password
    onSave(payload)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      <Input label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} error={errors.nombre} placeholder="Nombre completo" />
      <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} placeholder="correo@ejemplo.com" />
      {isNew && (
        <Input label="Contraseña" name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} placeholder="••••••••" />
      )}
      <Select label="Rol" name="rol" value={form.rol} onChange={handleChange} error={errors.rol} options={roleOptions} placeholder="Seleccionar rol" />
      <div className="flex gap-3 pt-2">
        <Button type="submit" loading={loading}>{isNew ? 'Crear usuario' : 'Guardar cambios'}</Button>
        <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancelar</Button>
      </div>
    </form>
  )
}
