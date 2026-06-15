export const roleLabels = {
  admin: 'Administrador',
  profesional: 'Profesional',
  recepcionista: 'Recepcionista',
};

export const estadoCitaLabels = {
  pendiente: 'Pendiente',
  confirmada: 'Confirmada',
  realizada: 'Realizada',
  cancelada: 'Cancelada',
};

export const getRoleLabel = (rol) => roleLabels[rol] || rol;

export const estadoCitaColors = {
  pendiente: 'bg-accent text-white',
  confirmada: 'bg-primary text-white',
  realizada: 'bg-secondary text-white',
  cancelada: 'bg-danger text-white',
};
