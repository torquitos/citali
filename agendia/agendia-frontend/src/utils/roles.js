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

export const roleColors = {
  admin: 'bg-primary/10 text-primary',
  profesional: 'bg-secondary/10 text-secondary',
  recepcionista: 'bg-accent/10 text-accent',
};

export const getRoleColor = (rol) => roleColors[rol] || 'bg-gray-100 text-text-secondary';

export const estadoCitaColors = {
  pendiente: 'bg-accent text-white',
  confirmada: 'bg-primary text-white',
  realizada: 'bg-secondary text-white',
  cancelada: 'bg-danger text-white',
};
