import { z } from 'zod'

export const PasswordSchema = z
  .string()
  .min(8)
  .max(20)
  .refine((password) => /[A-Z]/.test(password), 'one_upper_case_letter')
  .refine((password) => /[a-z]/.test(password), 'one_lower_case_letter')
  .refine((password) => /[0-9]/.test(password), 'one_number')
  .refine((password) => /[=!@#$%^&*_-]/.test(password), 'one_special_character')
