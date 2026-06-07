// import * as Yup from 'yup'

// const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

// export const validationRules = {
//   fullName: Yup.string()
//     .trim()
//     .required('Full name is required')
//     .min(2, 'Name must be at least 2 characters')
//     .max(100, 'Name must not exceed 100 characters'),

//   email: Yup.string()
//     .trim()
//     .required('Email address is required')
//     .email('Invalid email address')
//     .matches(EMAIL_PATTERN, 'Invalid email format'),

//   phone: Yup.string()
//     .trim()
//     .required('Phone number is required')
//     .matches(/^\+?[\d\s\-\(\)]+$/, 'Invalid phone number format')
//     .min(10, 'Phone number must be at least 10 digits'),

//   name: Yup.string()
//     .trim()
//     .required('Name is required')
//     .min(2, 'Name must be at least 2 characters')
//     .max(100, 'Name must not exceed 100 characters'),

//   password: Yup.string()
//     .required('Password is required')
//     .min(8, 'Password must be at least 8 characters'),

//   confirmPassword: Yup.string()
//     .required('Please confirm your password')
//     .oneOf([Yup.ref('password')], 'Passwords must match'),

//   amount: Yup.number()
//     .transform((value, originalValue) => {
//       if (originalValue === '' || originalValue === null) return undefined
//       return value
//     })
//     .required('Amount is required')
//     .positive('Amount must be positive')
//     .min(1, 'Amount must be at least ₹1')
//     .max(1000000, 'Amount cannot exceed ₹10,00,000')
//     .test('decimal-places', 'Amount can have maximum 2 decimal places', (value) => {
//       if (value === undefined || value === null) return true
//       const decimalPart = value.toString().split('.')[1]
//       return !decimalPart || decimalPart.length <= 2
//     }),

//   address: Yup.string()
//     .trim()
//     .required('Address is required')
//     .min(10, 'Address must be at least 10 characters'),

//   city: Yup.string()
//     .trim()
//     .required('City is required'),

//   state: Yup.string()
//     .trim()
//     .required('State is required'),

//   pincode: Yup.string()
//     .trim()
//     .required('Pincode is required')
//     .matches(/^\d{6}$/, 'Pincode must be 6 digits'),

//   gst: Yup.string()
//     .trim()
//     .matches(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, 'Invalid GST number'),
// }

// export const getValidationSchema = (fieldNames: string[] = []) => {
//   const schema: Record<string, any> = {}
//   fieldNames.forEach((key) => {
//     if (validationRules[key as keyof typeof validationRules]) {
//       schema[key] = validationRules[key as keyof typeof validationRules]
//     } else {
//       schema[key] = Yup.string()
//     }
//   })

//   return Yup.object().shape(schema)
// }

// export default { validationRules, getValidationSchema }

import * as Yup from 'yup'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const validationRules = {
  fullName: Yup.string()
    .trim()
    .required('Full name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must not exceed 100 characters'),

  email: Yup.string()
    .trim()
    .required('Email address is required')
    .email('Invalid email address')
    .matches(EMAIL_PATTERN, 'Invalid email format'),

  phone: Yup.string()
    .trim()
    .required('Phone number is required')
    .matches(/^\+?[\d\s\-\(\)]+$/, 'Invalid phone number format')
    .min(10, 'Phone number must be at least 10 digits'),

  name: Yup.string()
    .trim()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must not exceed 100 characters'),

  password: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters'),

  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords must match'),

  amount: Yup.number()
    .transform((value: any, originalValue: any) => {
      if (originalValue === '' || originalValue === null || originalValue === undefined) {
        return undefined
      }
      return typeof originalValue === 'string' ? Number(originalValue) : value
    })
    .typeError('Amount is required')
    .required('Amount is required')
    .positive('Amount must be positive')
    .min(1, 'Amount must be at least ₹1')
    .max(1000000, 'Amount cannot exceed ₹10,00,000')
    .test(
      'decimal-places',
      'Amount can have maximum 2 decimal places',
      (value: number | undefined | null) => {
        if (value === undefined || value === null) return false
        const decimalPart = value.toString().split('.')[1]
        return !decimalPart || decimalPart.length <= 2
      }
    ),

  address: Yup.string()
    .trim()
    .required('Address is required')
    .min(10, 'Address must be at least 10 characters'),

  city: Yup.string()
    .trim()
    .required('City is required'),

  state: Yup.string()
    .trim()
    .required('State is required'),

  pincode: Yup.string()
    .trim()
    .required('Pincode is required')
    .matches(/^\d{6}$/, 'Pincode must be 6 digits'),

  gst: Yup.string()
    .trim()
    .matches(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
      'Invalid GST number'
    ),
}

export const getValidationSchema = (fieldNames: string[] = []) => {
  const schema: Record<string, Yup.AnySchema> = {}

  fieldNames.forEach((key) => {
    if (validationRules[key as keyof typeof validationRules]) {
      schema[key] = validationRules[key as keyof typeof validationRules]
    } else {
      schema[key] = Yup.string()
    }
  })

  return Yup.object().shape(schema)
}

export default {
  validationRules,
  getValidationSchema,
}
