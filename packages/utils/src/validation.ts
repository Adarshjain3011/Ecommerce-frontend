import { z } from 'zod'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const IMAGE_TYPE_PATTERN = /^image\/(jpeg|png|webp|gif|bmp)$/
const MAX_IMAGE_SIZE = 5 * 1024 * 1024

const fileSchema = z.any().refine((value): value is File => value instanceof File, {
  message: 'A valid file is required',
})

const imageFileSchema = fileSchema
  .refine((file) => file.size <= MAX_IMAGE_SIZE, 'Image size must be 5MB or less')
  .refine((file) => IMAGE_TYPE_PATTERN.test(file.type), 'Image must be JPG, PNG, WEBP, GIF, or BMP')

export const positiveNumberString = z
  .string()
  .trim()
  .min(1, 'This field is required')
  .refine((value) => /^\d+(\.\d{1,2})?$/.test(value), 'Enter a valid number')
  .refine((value) => Number(value) > 0, 'Value must be greater than zero')

export const optionalNumberString = z.string().trim().optional().superRefine((value, ctx) => {
  if (value !== undefined && value !== '' && !/^\d+(\.\d{1,2})?$/.test(value)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Enter a valid number',
    })
  }
})

export const optionalIntegerString = z.string().trim().optional().superRefine((value, ctx) => {
  if (value !== undefined && value !== '' && !/^[0-9]+$/.test(value)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Enter a valid integer',
    })
  }
})

export const optionalUrlString = z.string().trim().optional().superRefine((value, ctx) => {
  if (value !== undefined && value !== '' && !z.string().url().safeParse(value).success) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Invalid URL',
    })
  }
})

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
    .regex(/^[+]?\d[\d\s\-()]*$/, 'Invalid phone number format')
    .min(10, 'Phone number must be at least 10 digits'),

  mobile: z
    .string()
    .trim()
    .min(1, 'Mobile number is required')
    .regex(/^\d{10}$/, 'Mobile number must be exactly 10 digits'),

  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must not exceed 100 characters'),

  password: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),

  confirmPassword: z.string().min(1, 'Please confirm your password'),

  amount: z.preprocess(
    (value: unknown) => {
      if (value === '' || value === null || value === undefined) {
        return undefined
      }
      return typeof value === 'string' ? Number(value) : value
    },
    z
      .number()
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
    .min(1, 'GST number is required')
    .regex(
      /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
      'Invalid GST number'
    ),

  pan: z
    .string()
    .trim()
    .min(1, 'PAN number is required')
    .regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN format (e.g., ABCDE1234F)'),

  ifsc: z
    .string()
    .trim()
    .min(1, 'IFSC code is required')
    .regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Invalid IFSC format (e.g., SBIN0001234)'),

  accountNumber: z
    .string()
    .trim()
    .min(1, 'Account number is required')
    .regex(/^\d{9,18}$/, 'Account number must be 9-18 digits'),

  role: z
    .string()
    .trim()
    .min(1, 'Role is required'),
}

// Tab shapes for Add Product module
const basicInfoShape = {
  productName: z.string().trim().min(2, 'Product name is required').max(100, 'Product name must not exceed 100 characters'),
  productType: z.enum(['simple', 'variable', 'digital']),
  sku: z.string().trim().min(1, 'SKU is required').regex(/^[A-Za-z0-9_-]+$/, 'SKU may only contain letters, numbers, hyphens, and underscores').max(50, 'SKU must not exceed 50 characters'),
  barcode: z.string().trim().optional(),
  brand: z.string().trim().optional(),
  category: z.string().trim().min(1, 'Category is required'),
  subCategory: z.string().trim().optional(),
  tags: z.string().trim().optional(),
  hsnCode: z.string().trim().optional().superRefine((value, ctx) => {
    if (value && !/^[0-9A-Za-z-]{1,20}$/.test(value)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Invalid HSN code' })
    }
  }),
  gstRate: z.string().trim().optional().superRefine((value, ctx) => {
    if (value && !/^\d{1,3}(\.\d{1,2})?$/.test(value)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Enter a valid GST rate' })
    }
  }),
  countryOfOrigin: z.string().trim().optional(),
  manufacturerName: z.string().trim().optional(),
}

const descriptionShape = {
  shortDescription: z.string().trim().optional().superRefine((value, ctx) => {
    if (value && value.length > 500) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Short description cannot exceed 500 characters' })
    }
  }),
  fullDescription: z.string().trim().optional().superRefine((value, ctx) => {
    if (value && value.length > 2000) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Full description cannot exceed 2000 characters' })
    }
  }),
  keyFeatures: z.array(z.string().trim().min(1, 'Feature cannot be empty')).optional(),
  specifications: z.array(z.object({ key: z.string().trim().min(1, 'Specification key is required'), value: z.string().trim().min(1, 'Specification value is required') })).optional(),
}

const imagesMediaShape = {
  thumbnailImage: imageFileSchema,
  galleryImages: z.array(imageFileSchema).optional(),
  variantImages: z.array(imageFileSchema).optional(),
  productVideoUrl: optionalUrlString,
}

const pricingShape = {
  mrp: positiveNumberString,
  sellingPrice: positiveNumberString,
  specialPrice: optionalNumberString,
  enableB2BPricing: z.boolean(),
  moq: optionalIntegerString,
  baseWholesalePrice: optionalNumberString,
}

const shippingShape = {
  weight: optionalNumberString,
  length: optionalNumberString,
  width: optionalNumberString,
  height: optionalNumberString,
  shippingClass: z.string().trim().optional(),
  freeShipping: z.boolean(),
  estimatedDeliveryDays: optionalIntegerString,
}

const availabilityShape = {
  availableForB2C: z.boolean(),
  availableForB2B: z.boolean(),
  productStatus: z.enum(['draft', 'active', 'inactive']),
  returnable: z.boolean(),
  returnDays: optionalIntegerString,
  warranty: optionalNumberString,
  leadTime: optionalIntegerString,
  creditAvailable: z.boolean(),
  creditDays: optionalIntegerString,
}

const variantsShape = {
  attributes: z.array(z.object({ name: z.string().trim().min(1, 'Attribute name is required'), values: z.array(z.string().trim().min(1, 'Attribute value is required')).min(1, 'Enter at least one attribute value') })).optional(),
  variants: z.array(z.object({ sku: z.string().trim().min(1, 'Variant SKU is required'), price: positiveNumberString, image: z.any().optional(), moq: optionalIntegerString, attributes: z.record(z.string(), z.string()).optional() })).optional(),
}

const seoShape = {
  urlSlug: z.string().trim().optional(),
  metaTitle: z.string().trim().optional().superRefine((value, ctx) => {
    if (value && value.length > 70) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Meta title cannot exceed 70 characters' })
    }
  }),
  metaDescription: z.string().trim().optional().superRefine((value, ctx) => {
    if (value && value.length > 160) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: 'Meta description cannot exceed 160 characters' })
    }
  }),
  metaKeywords: z.string().trim().optional(),
}

// Tab-specific validation schemas
export const basicInfoSchema = z.object(basicInfoShape)
export const descriptionSchema = z.object(descriptionShape)
export const imagesMediaSchema = z.object(imagesMediaShape)

export const pricingSchema = z.object(pricingShape).superRefine((data, ctx) => {
  if (data.enableB2BPricing) {
    if (!data.moq?.trim()) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['moq'], message: 'MOQ is required for B2B pricing' })
    }
    if (!data.baseWholesalePrice?.trim()) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['baseWholesalePrice'], message: 'Wholesale price is required for B2B pricing' })
    }
  }

  if (data.specialPrice?.trim() && data.sellingPrice?.trim()) {
    const special = Number(data.specialPrice)
    const selling = Number(data.sellingPrice)
    if (!Number.isNaN(special) && !Number.isNaN(selling) && special > selling) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['specialPrice'], message: 'Special price should not exceed selling price' })
    }
  }
})

export const shippingSchema = z.object(shippingShape)

export const availabilitySchema = z.object(availabilityShape).superRefine((data, ctx) => {
  if (data.returnable && !data.returnDays?.trim()) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['returnDays'], message: 'Return days are required when the product is returnable' })
  }

  if (data.creditAvailable && !data.creditDays?.trim()) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['creditDays'], message: 'Credit days are required when credit is enabled' })
  }
})

export const variantsSchema = z.object({
  productType: z.enum(['simple', 'variable', 'digital']),
  ...variantsShape,
}).superRefine((data, ctx) => {
  if (data.productType === 'variable') {
    if (!data.attributes?.length) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['attributes'], message: 'Add at least one attribute for variable products' })
    }
    if (!data.variants?.length) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['variants'], message: 'Generate at least one variant for variable products' })
    }
  }
})

export const seoSchema = z.object(seoShape)

// Unified complete addProductSchema built from modular tab shapes
export const addProductSchema = z
  .object({
    ...basicInfoShape,
    ...descriptionShape,
    ...imagesMediaShape,
    ...pricingShape,
    ...shippingShape,
    ...availabilityShape,
    ...variantsShape,
    ...seoShape,
  })
  .superRefine((data, ctx) => {
    // Re-apply pricing refinements
    if (data.enableB2BPricing) {
      if (!data.moq?.trim()) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['moq'], message: 'MOQ is required for B2B pricing' })
      }
      if (!data.baseWholesalePrice?.trim()) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['baseWholesalePrice'], message: 'Wholesale price is required for B2B pricing' })
      }
    }
    if (data.specialPrice?.trim() && data.sellingPrice?.trim()) {
      const special = Number(data.specialPrice)
      const selling = Number(data.sellingPrice)
      if (!Number.isNaN(special) && !Number.isNaN(selling) && special > selling) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['specialPrice'], message: 'Special price should not exceed selling price' })
      }
    }

    // Re-apply availability refinements
    if (data.returnable && !data.returnDays?.trim()) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['returnDays'], message: 'Return days are required when the product is returnable' })
    }
    if (data.creditAvailable && !data.creditDays?.trim()) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['creditDays'], message: 'Credit days are required when credit is enabled' })
    }

    // Re-apply variants refinements
    if (data.productType === 'variable') {
      if (!data.attributes?.length) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['attributes'], message: 'Add at least one attribute for variable products' })
      }
      if (!data.variants?.length) {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['variants'], message: 'Generate at least one variant for variable products' })
      }
    }
  })

// Helper to validate a specific tab in the Add Product wizard
export const validateProductTab = (tabName: string, data: any) => {
  let schema: z.ZodTypeAny

  switch (tabName) {
    case 'Basic Information':
      schema = basicInfoSchema
      break
    case 'Description':
      schema = descriptionSchema
      break
    case 'Images & Media':
      schema = imagesMediaSchema
      break
    case 'Pricing':
      schema = pricingSchema
      break
    case 'Shipping':
      schema = shippingSchema
      break
    case 'Availability':
      schema = availabilitySchema
      break
    case 'Variants':
      schema = variantsSchema
      break
    case 'SEO':
      schema = seoSchema
      break
    default:
      return { success: true, errors: {} }
  }

  const result = schema.safeParse(data)
  if (result.success) {
    return { success: true, errors: {} }
  }

  const errors: Record<string, string> = {}
  result.error.issues.forEach((issue) => {
    const pathKey = issue.path[0]
    if (typeof pathKey === 'string') {
      if (!errors[pathKey]) {
        errors[pathKey] = issue.message
      }
    }
  })

  return { success: false, errors }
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
  addProductSchema,
  getValidationSchema,
  validateProductTab,
  basicInfoSchema,
  descriptionSchema,
  imagesMediaSchema,
  pricingSchema,
  shippingSchema,
  availabilitySchema,
  variantsSchema,
  seoSchema,
}
