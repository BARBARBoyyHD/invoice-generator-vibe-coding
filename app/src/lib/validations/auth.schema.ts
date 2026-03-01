import { z } from 'zod'

/**
 * Email validation schema
 * Validates email format using Zod's built-in email validation
 */
export const emailSchema = z.string({
  message: 'Email is required'
}).email('Invalid email address')

/**
 * Password validation schema
 * Requires minimum 8 characters
 */
export const passwordSchema = z.string({
  message: 'Password is required'
}).min(8, 'Password must be at least 8 characters')

/**
 * Login form schema
 * Combines email and password validation
 */
export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema
})

/**
 * Signup form schema
 * Includes password confirmation matching
 */
export const signupSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: passwordSchema,
  fullName: z.string().optional()
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
})

/**
 * Password reset request schema
 * Email only for requesting reset link
 */
export const resetPasswordRequestSchema = z.object({
  email: emailSchema
})

/**
 * Password reset completion schema
 * New password with confirmation
 */
export const resetPasswordSchema = z.object({
  password: passwordSchema,
  confirmPassword: passwordSchema
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword']
})

/**
 * Type exports for use in forms
 */
export type LoginFormData = z.infer<typeof loginSchema>
export type SignupFormData = z.infer<typeof signupSchema>
export type ResetPasswordRequestFormData = z.infer<typeof resetPasswordRequestSchema>
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>
