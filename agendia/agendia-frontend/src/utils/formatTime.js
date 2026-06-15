import { format, parseISO } from 'date-fns';

export const formatTime = (date) => {
  if (!date) return '';
  return format(typeof date === 'string' ? parseISO(date) : date, 'HH:mm');
};

export const formatHora = (time) => {
  if (!time) return '';
  return time.substring(0, 5);
};
