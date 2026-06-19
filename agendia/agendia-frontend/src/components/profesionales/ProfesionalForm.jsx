import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Card from '../ui/Card'
import EspecialidadSelect from './EspecialidadSelect'
import { listarEspecialidades } from '../../api/especialidades.api'

const emptyForm = {
  nombre: '',
  email: '',
  password: '',
  telefono: '',
  direccion: '',
  especialidadIds: [],
}

export default function ProfesionalForm({ initialData, onSave, loading }) {
  const navigate = useNavigate()
  const isEdit = !!initialData
  const [form, setForm] = useState(emptyForm)
  const [especialidades, setEspecialidades] = useState([])
  const [errors, setErrors] = useState({})

  useEffect(() => {
    listarEspecialidades()
      .then((res) => setEspecialidades(res.data?.data || res.data || []))
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (initialData) {
      setForm({
        nombre: initialData.nombre || initialData.usuario?.nombre || '',
        email: initialData.email || initialData.usuario?.email || '',
        password: '',
        telefono: initialData.telefono || '',
        direccion: initialData.direccion || '',
        especialidadIds: initialData.especialidades
          ? initialData.especialidades.map((e) => (typeof e === 'object' ? e.id : e))
          : initialData.especialidadIds || [],
      })
    }
  }, [initialData])

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }))
  }

  const validate = () => {
    const errs = {}
    if (!form.nombre.trim()) errs.nombre = 'El nombre es obligatorio'
    if (!form.email.trim()) errs.email = 'El email es obligatorio'
    if (!isEdit && !form.password.trim()) errs.password = 'La contraseña es obligatoria'
    if (!form.telefono.trim()) errs.telefono = 'El teléfono es obligatorio'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const payload = { ...form }
    if (isEdit || !payload.password) delete payload.password
    onSave(payload)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <div className="p-6 space-y-5">
          <h3 className="text-lg font-semibold text-text">
            {isEdit ? 'Editar profesional' : 'Nuevo profesional'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Nombre completo" placeholder="Ej. Dr. Juan Pérez" value={form.nombre} onChange={handleChange('nombre')} error={errors.nombre} />
            <Input label="Email" type="email" placeholder="ejemplo@correo.com" value={form.email} onChange={handleChange('email')} error={errors.email} />
            {!isEdit && (
              <Input label="Contraseña" type="password" placeholder="••••••••" value={form.password} onChange={handleChange('password')} error={errors.password} />
            )}
            <Input label="Teléfono" placeholder="+52 555 123 4567" value={form.telefono} onChange={handleChange('telefono')} error={errors.telefono} />
            <div className="md:col-span-2">
              <Input label="Dirección" placeholder="Calle y número, colonia, ciudad" value={form.direccion} onChange={handleChange('direccion')} />
            </div>
          </div>
          <EspecialidadSelect
            especialidades={especialidades}
            selected={form.especialidadIds}
            onChange={(ids) => setForm((prev) => ({ ...prev, especialidadIds: ids }))}
          />
        </div>
      </Card>
      <div className="flex justify-end gap-3">
        <Button type="button" variant="ghost" onClick={() => navigate(-1)}>Cancelar</Button>
        <Button type="submit" loading={loading}>{isEdit ? 'Actualizar profesional' : 'Guardar profesional'}</Button>
      </div>
    </form>
  )
}
