import { useState } from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'

export default function CancelarModal({ isOpen, onClose, cita, onSave, loading }) {
  const [motivo, setMotivo] = useState('')

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Cancelar cita">
      <div className="space-y-4">
        <p className="text-sm text-text-secondary">
          ¿Estás seguro de cancelar la cita de <strong>{cita?.cliente?.nombre || cita?.cliente_nombre || 'este cliente'}</strong>?
        </p>
        <div>
          <label className="block text-sm font-medium text-text mb-1">Motivo de cancelación</label>
          <textarea
            value={motivo}
            onChange={(e) => setMotivo(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-gray-300 bg-surface px-3 py-2 text-sm text-text placeholder-text-secondary transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-danger"
            placeholder="Indica el motivo..."
          />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="ghost" onClick={onClose}>Volver</Button>
          <Button variant="danger" onClick={() => onSave(motivo)} disabled={!motivo.trim()} loading={loading}>
            Confirmar cancelación
          </Button>
        </div>
      </div>
    </Modal>
  )
}
