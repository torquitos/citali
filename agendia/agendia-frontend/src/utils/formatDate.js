import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';

export const formatDate = (date) => {
  if (!date) return '';
  return format(typeof date === 'string' ? parseISO(date) : date, 'dd/MM/yyyy', { locale: es });
};

export const formatDateFull = (date) => {
  if (!date) return '';
  return format(typeof date === 'string' ? parseISO(date) : date, "d 'de' MMMM 'de' yyyy", { locale: es });
};

export const formatDateTime = (date) => {
  if (!date) return '';
  return format(typeof date === 'string' ? parseISO(date) : date, "dd/MM/yyyy HH:mm", { locale: es });
};

export const formatDateInput = (date) => {
  if (!date) return '';
  return format(typeof date === 'string' ? parseISO(date) : date, 'yyyy-MM-dd');
};

export const formatDateShort = (date) => {
  if (!date) return '';
  return format(typeof date === 'string' ? parseISO(date) : date, 'dd/MM/yyyy');
};
