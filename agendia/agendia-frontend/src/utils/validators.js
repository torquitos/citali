import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
});

export const clienteSchema = z.object({
  nombre: z.string().min(2, 'Mínimo 2 caracteres'),
  email: z.string().email('Email inválido').or(z.literal('')).optional(),
  telefono: z.string().min(7, 'Mínimo 7 caracteres'),
  direccion: z.string().optional(),
  nota: z.string().optional(),
});

export const citaSchema = z.object({
  clienteId: z.number({ required_error: 'Selecciona un cliente' }),
  profesionalId: z.number({ required_error: 'Selecciona un profesional' }),
  fecha: z.string().min(1, 'Selecciona una fecha'),
  hora: z.string().min(1, 'Selecciona una hora'),
  notas: z.string().optional(),
});

export const usuarioSchema = z.object({
  nombre: z.string().min(3, 'Mínimo 3 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres').optional().or(z.literal('')),
  rol: z.string().min(1, 'Selecciona un rol'),
});
