import { z } from 'zod'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const validationRules = {
  fullName: z
    .string()
    .trim()
    .min(1, 'Full name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must not exceed 100 characters'),

  email: z
    .string()
    .trim()
    .min(1, 'Email address is required')
    .email('Invalid email address')
    .regex(EMAIL_PATTERN, 'Invalid email format'),

  phone: z
    .string()
    .trim()
    .min(1, 'Phone number is required')
    .regex(/^[+]?[\d\s\-()]+$/, 'Invalid phone number format')
    .min(10, 'Phone number must be at least 10 digits'),

  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must not exceed 100 characters'),

  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),

  confirmPassword: z.string().min(1, 'Please confirm your password'),

  amount: z.preprocess(
    (value: unknown) => {
      if (value === '' || value === null || value === undefined) {
        return undefined
      }
      return typeof value === 'string' ? Number(value) : value
    },
    z
      .number({
        required_error: 'Amount is required',
        invalid_type_error: 'Amount is required',
      })
      .positive('Amount must be positive')
      .min(1, 'Amount must be at least ₹1')
      .max(1000000, 'Amount cannot exceed ₹10,00,000')
      .refine(
        (value: number) => {
          const decimalPart = value.toString().split('.')[1]
          return !decimalPart || decimalPart.length <= 2
        },
        'Amount can have maximum 2 decimal places'
      )
  ),

  address: z
    .string()
    .trim()
    .min(1, 'Address is required')
    .min(10, 'Address must be at least 10 characters'),

  city: z
    .string()
    .trim()
    .min(1, 'City is required'),

  state: z
    .string()
    .trim()
    .min(1, 'State is required'),

  pincode: z
    .string()
    .trim()
    .min(1, 'Pincode is required')
    .regex(/^\d{6}$/, 'Pincode must be 6 digits'),

  gst: z
    .string()
    .trim()
    .regex(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
      'Invalid GST number'
    ),
}

export const getValidationSchema = (fieldNames: string[] = []) => {
  const schema: Record<string, z.ZodTypeAny> = {}

  fieldNames.forEach((key) => {
    if (validationRules[key as keyof typeof validationRules]) {
      schema[key] = validationRules[key as keyof typeof validationRules]
    } else {
      schema[key] = z.string()
    }
  })

  return z
    .object(schema)
    .superRefine((data: Record<string, unknown>, ctx: z.RefinementCtx) => {
      if (
        'password' in data &&
        'confirmPassword' in data &&
        data.password !== data.confirmPassword
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['confirmPassword'],
          message: 'Passwords must match',
        })
      }
    })
}

export default {
  validationRules,
  getValidationSchema,
}
