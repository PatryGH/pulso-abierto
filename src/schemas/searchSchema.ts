import { z } from 'zod'

export const SORT_OPTIONS = [
  { value: 'name', label: 'Nombre (A-Z)' },
  { value: 'price', label: 'Precio (mayor a menor)' },
  { value: 'change', label: 'Variación 24 h (mayor a menor)' },
] as const

export const searchSchema = z.object({
  query: z
    .string()
    .trim()
    .max(30, 'Escribe como máximo 30 caracteres.')
    // Vacío = ver todas; si hay texto, debe tener al menos 2 caracteres.
    .refine((value) => value.length === 0 || value.length >= 2, {
      message: 'Escribe al menos 2 caracteres (sin contar espacios) o deja el campo vacío.',
    }),
  sort: z.enum(['name', 'price', 'change'], {
    message: 'Elige una de las opciones de orden disponibles.',
  }),
})

export type SearchFormValues = { query: string; sort: string }
// `sort` se valida con z.enum, por lo que el dato limpio ya es un SortKey.
export type SearchErrors = Partial<Record<keyof SearchFormValues, string>>

/** Valida con safeParse y devuelve los datos limpios o un mensaje por campo. */
export function validateSearch(values: SearchFormValues) {
  const result = searchSchema.safeParse(values)
  if (result.success) {
    return { success: true as const, data: result.data }
  }
  const errors: SearchErrors = {}
  for (const issue of result.error.issues) {
    const field = issue.path[0] as keyof SearchFormValues
    errors[field] ??= issue.message
  }
  return { success: false as const, errors }
}
