import * as Yup from "yup";

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const validationRules = {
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

  role: Yup.string()
    .required('Role is required'),

  password: Yup.string()
    .required('Password is required')
    .min(8, 'Password must be at least 8 characters')
   /*  .matches(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
      'Password must contain uppercase, lowercase, number, and special character (!@#$%^&*)'
    ) */,

  confirmPassword: Yup.string()
    .required('Please confirm your password')
    .oneOf([Yup.ref('password')], 'Passwords must match'),

  amount: Yup.number()
    .transform((value, originalValue) => {
      // Handle empty string or null
      if (originalValue === '' || originalValue === null) return undefined;
      return value;
    })
    .required('Amount is required')
    .positive('Amount must be positive')
    .min(1, 'Amount must be at least ₹1')
    .max(1000000, 'Amount cannot exceed ₹10,00,000')
    .test('decimal-places', 'Amount can have maximum 2 decimal places', (value) => {
      if (value === undefined || value === null) return true;
      const decimalPart = value.toString().split('.')[1];
      return !decimalPart || decimalPart.length <= 2;
    }),

  packageName: Yup.string()
    .trim()
    .required('Package name is required')
    .min(2, 'Package name must be at least 2 characters')
    .max(100, 'Package name must not exceed 100 characters'),

  module: Yup.string()
    .required('Module is required'),

  serviceType: Yup.string()
    .trim()
    .required('Service type is required')
    .min(2, 'Service type must be at least 2 characters'),

  commissionType: Yup.string()
    .required('Commission type is required')
    .oneOf(['PERCENTAGE', 'FLAT'], 'Invalid commission type'),

  userId: Yup.string()
    .trim()
    .required('User ID is required'),

  packageId: Yup.string()
    .trim()
    .required('Package is required'),
};

const getValidationSchema = (fieldNames: string[] = []) => {
  const schema: Record<string, any> = {};
  fieldNames.forEach((key) => {
    if (validationRules[key as keyof typeof validationRules]) {
      schema[key] = validationRules[key as keyof typeof validationRules];
    } else {
      schema[key] = Yup.string();
    }
  });

  return Yup.object().shape(schema);
};

export default getValidationSchema;
export { validationRules };
