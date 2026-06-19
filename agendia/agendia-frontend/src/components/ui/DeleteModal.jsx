import Modal from './Modal'
import Button from './Button'

export default function DeleteModal({ isOpen, onClose, onConfirm, title, description, loading }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title || 'Confirmar eliminación'} size="sm">
      <p className="text-sm text-text-secondary mb-6">{description || '¿Estás seguro de eliminar este elemento? Esta acción no se puede deshacer.'}</p>
      <div className="flex justify-end gap-3">
        <Button variant="ghost" onClick={onClose} disabled={loading}>Cancelar</Button>
        <Button variant="danger" onClick={onConfirm} loading={loading}>Eliminar</Button>
      </div>
    </Modal>
  )
}
