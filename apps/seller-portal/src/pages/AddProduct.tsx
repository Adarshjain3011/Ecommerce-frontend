import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { TextField, SelectBox, Checkbox, RadioButton } from '@ecom-b2b/ui'
import { addProductSchema, toastr, confirmAction, validateProductTab } from '@ecom-b2b/utils'

interface Specification {
  key: string
  value: string
}

interface Attribute {
  name: string
  values: string[]
}

interface Variant {
  sku: string
  price: string
  image: File | null
  moq: string
  attributes: Record<string, string>
}

interface FormData {
  // Basic Information
  productName: string
  productType: 'simple' | 'variable' | 'digital'
  sku: string
  barcode: string
  brand: string
  category: string
  subCategory: string
  tags: string
  hsnCode: string
  gstRate: string
  countryOfOrigin: string
  manufacturerName: string

  // Description
  shortDescription: string
  fullDescription: string
  keyFeatures: string[]
  specifications: Specification[]

  // Images & Media
  thumbnailImage: File | null
  galleryImages: File[]
  variantImages: File[]
  productVideoUrl: string

  // Pricing
  mrp: string
  sellingPrice: string
  specialPrice: string
  enableB2BPricing: boolean
  moq: string
  baseWholesalePrice: string

  // Shipping
  weight: string
  length: string
  width: string
  height: string
  shippingClass: string
  freeShipping: boolean
  estimatedDeliveryDays: string

  // Availability
  availableForB2C: boolean
  availableForB2B: boolean
  productStatus: 'draft' | 'active' | 'inactive'
  returnable: boolean
  returnDays: string
  warranty: string
  leadTime: string
  creditAvailable: boolean
  creditDays: string

  // Variants
  attributes: Attribute[]
  variants: Variant[]

  // SEO
  urlSlug: string
  metaTitle: string
  metaDescription: string
  metaKeywords: string
}

const AddProduct = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState(0)
  const [currentFeature, setCurrentFeature] = useState('')
  const [currentSpecKey, setCurrentSpecKey] = useState('')
  const [currentSpecValue, setCurrentSpecValue] = useState('')
  const [currentAttributeName, setCurrentAttributeName] = useState('')
  const [currentAttributeValues, setCurrentAttributeValues] = useState('')

  const [formData, setFormData] = useState<FormData>({
    // Basic Information
    productName: '',
    productType: 'simple',
    sku: '',
    barcode: '',
    brand: '',
    category: '',
    subCategory: '',
    tags: '',
    hsnCode: '',
    gstRate: '',
    countryOfOrigin: '',
    manufacturerName: '',

    // Description
    shortDescription: '',
    fullDescription: '',
    keyFeatures: [],
    specifications: [],

    // Images & Media
    thumbnailImage: null,
    galleryImages: [],
    variantImages: [],
    productVideoUrl: '',

    // Pricing
    mrp: '',
    sellingPrice: '',
    specialPrice: '',
    enableB2BPricing: false,
    moq: '',
    baseWholesalePrice: '',

    // Shipping
    weight: '',
    length: '',
    width: '',
    height: '',
    shippingClass: '',
    freeShipping: false,
    estimatedDeliveryDays: '',

    // Availability
    availableForB2C: true,
    availableForB2B: false,
    productStatus: 'draft',
    returnable: true,
    returnDays: '7',
    warranty: '',
    leadTime: '',
    creditAvailable: false,
    creditDays: '',

    // Variants
    attributes: [],
    variants: [],

    // SEO
    urlSlug: '',
    metaTitle: '',
    metaDescription: '',
    metaKeywords: '',
  })

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [focusedTextarea, setFocusedTextarea] = useState<string | null>(null)
  const [maxCompletedTab, setMaxCompletedTab] = useState(0)
  const [isSavingTab, setIsSavingTab] = useState(false)

  const categories = [
    { value: 'electronics', label: 'Electronics' },
    { value: 'accessories', label: 'Accessories' },
    { value: 'furniture', label: 'Furniture' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'home-appliances', label: 'Home Appliances' },
  ]

  const subCategories = [
    { value: 'mobile', label: 'Mobile Phones' },
    { value: 'laptop', label: 'Laptops' },
    { value: 'headphones', label: 'Headphones' },
  ]

  const shippingClasses = [
    { value: 'standard', label: 'Standard' },
    { value: 'express', label: 'Express' },
    { value: 'overnight', label: 'Overnight' },
  ]

  const tabs = useMemo(
    () => [
      'Basic Information',
      'Description',
      'Images & Media',
      'Pricing',
      'Shipping',
      'Availability',
      ...(formData.productType === 'variable' ? ['Variants'] : []),
      'SEO'
    ],
    [formData.productType]
  )

  useEffect(() => {
    if (activeTab >= tabs.length) {
      setActiveTab(tabs.length - 1)
    }
  }, [activeTab, tabs.length])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    const fieldName = name as keyof FormData

    setFormData(prev => ({
      ...prev,
      [fieldName]: type === 'checkbox' ? checked : value
    }))

    // Auto-generate slug from product name
    if (fieldName === 'productName') {
      setFormData(prev => ({
        ...prev,
        urlSlug: value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
      }))
    }

    // Clear error for this field
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: undefined
      }))
    }
  }

  const handleRadioChange = (name: keyof FormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // If changing productType away from 'variable' and currently on Variants tab, go back to Basic Information
    if (name === 'productType' && value !== 'variable' && tabs[activeTab] === 'Variants') {
      setActiveTab(0)
    }
  }

  const addKeyFeature = () => {
    if (currentFeature.trim()) {
      setFormData(prev => ({
        ...prev,
        keyFeatures: [...prev.keyFeatures, currentFeature.trim()]
      }))
      setCurrentFeature('')
    }
  }

  const removeKeyFeature = (index: number) => {
    setFormData(prev => ({
      ...prev,
      keyFeatures: prev.keyFeatures.filter((_, i) => i !== index)
    }))
  }

  const addSpecification = () => {
    if (currentSpecKey.trim() && currentSpecValue.trim()) {
      setFormData(prev => ({
        ...prev,
        specifications: [...prev.specifications, { key: currentSpecKey.trim(), value: currentSpecValue.trim() }]
      }))
      setCurrentSpecKey('')
      setCurrentSpecValue('')
    }
  }

  const removeSpecification = (index: number) => {
    setFormData(prev => ({
      ...prev,
      specifications: prev.specifications.filter((_, i) => i !== index)
    }))
  }

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({
        ...prev,
        thumbnailImage: e.target.files![0]
      }))
    }
  }

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData(prev => ({
        ...prev,
        galleryImages: [...prev.galleryImages, ...Array.from(e.target.files!)]
      }))
    }
  }

  const addAttribute = () => {
    if (currentAttributeName.trim() && currentAttributeValues.trim()) {
      const values = currentAttributeValues.split(',').map(v => v.trim()).filter(v => v)
      setFormData(prev => ({
        ...prev,
        attributes: [...prev.attributes, { name: currentAttributeName.trim(), values }]
      }))
      setCurrentAttributeName('')
      setCurrentAttributeValues('')
    }
  }

  const removeAttribute = (index: number) => {
    setFormData(prev => ({
      ...prev,
      attributes: prev.attributes.filter((_, i) => i !== index)
    }))
  }

  const generateVariants = () => {
    if (formData.attributes.length === 0) return

    const combinations: Variant[] = []
    const generateCombinations = (attrs: Attribute[], index: number, current: Record<string, string>) => {
      if (index === attrs.length) {
        const attrStr = Object.values(current).join('-')
        combinations.push({
          sku: `${formData.sku}-${attrStr}`,
          price: '',
          image: null,
          moq: '',
          attributes: { ...current }
        })
        return
      }

      const attr = attrs[index]
      for (const value of attr.values) {
        generateCombinations(attrs, index + 1, { ...current, [attr.name]: value })
      }
    }

    generateCombinations(formData.attributes, 0, {})
    setFormData(prev => ({ ...prev, variants: combinations }))
  }

  const updateVariant = (index: number, field: keyof Variant, value: any) => {
    setFormData(prev => ({
      ...prev,
      variants: prev.variants.map((v, i) => i === index ? { ...v, [field]: value } : v)
    }))
  }

  const calculateDiscount = () => {
    if (formData.mrp && formData.sellingPrice) {
      const mrp = parseFloat(formData.mrp)
      const selling = parseFloat(formData.sellingPrice)
      if (mrp > 0) {
        return ((mrp - selling) / mrp * 100).toFixed(2)
      }
    }
    return '0'
  }

  const validateForm = () => {
    const result = addProductSchema.safeParse(formData)

    if (result.success) {
      setErrors({})
      return true
    }

    const newErrors: Partial<Record<keyof FormData, string>> = {}
    result.error.issues.forEach((issue) => {
      const pathKey = issue.path[0]
      if (typeof pathKey === 'string') {
        const key = pathKey as keyof FormData
        if (!newErrors[key]) {
          newErrors[key] = issue.message
        }
      }
    })

    setErrors(newErrors)
    return false
  }

  const saveTabMock = async (tabName: string, data: FormData) => {
    console.log(`Saving progress for tab "${tabName}":`, data)
    await new Promise((resolve) => setTimeout(resolve, 800))
    if (data.productName === 'trigger_save_error') {
      throw new Error('Database connection timeout. Failed to save product progress.')
    }
  }

  const handleTabClick = async (targetIndex: number) => {
    if (targetIndex === activeTab) return
    if (isSavingTab) return

    if (targetIndex > activeTab) {
      const currentTabName = tabs[activeTab]
      const validation = validateProductTab(currentTabName, formData)

      if (!validation.success) {
        const newErrors: Partial<Record<keyof FormData, string>> = {}
        Object.entries(validation.errors).forEach(([key, msg]) => {
          newErrors[key as keyof FormData] = msg
        })
        setErrors(newErrors)
        toastr.warning(`Please resolve validation errors in the "${currentTabName}" tab.`, 'Validation Warning')
        return
      }

      setErrors({})
      setIsSavingTab(true)

      try {
        await saveTabMock(currentTabName, formData)
        toastr.success(`${currentTabName} progress saved successfully!`, 'Draft Saved')
        setMaxCompletedTab((prev) => Math.max(prev, activeTab + 1))
        setActiveTab(targetIndex)
      } catch (error: any) {
        console.error(`Error saving tab ${currentTabName}:`, error)
        toastr.error(error.message || 'Failed to save tab progress. Please try again.', 'Save Error')
      } finally {
        setIsSavingTab(false)
      }
    } else {
      setActiveTab(targetIndex)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toastr.warning('Please fill all required fields and resolve validation errors.', 'Validation Warning')
      return
    }

    const result = await confirmAction({
      title: 'Submit Product for Approval',
      text: 'Are you sure you want to submit this product? It will be sent to the admin team for approval.',
      confirmButtonText: 'Yes, Submit'
    })
    if (!result.isConfirmed) return

    setIsSubmitting(true)

    try {
      // TODO: Replace with actual API call
      const productData = {
        ...formData,
        mrp: parseFloat(formData.mrp),
        sellingPrice: parseFloat(formData.sellingPrice),
        specialPrice: formData.specialPrice ? parseFloat(formData.specialPrice) : null,
        moq: formData.moq ? parseInt(formData.moq) : null,
        baseWholesalePrice: formData.baseWholesalePrice ? parseFloat(formData.baseWholesalePrice) : null,
      }

      console.log('Submitting product:', productData)

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      navigate('/products', { state: { message: 'Product submitted for approval successfully!' } })
    } catch (error) {
      console.error('Error submitting product:', error)
      toastr.error('Failed to submit product. Please try again.', 'Error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderFloatingTextArea = (
    label: string,
    name: keyof FormData,
    placeholder: string,
    rows: number = 4,
    maxLength?: number
  ) => {
    const hasValue = (formData[name] as string).length > 0
    const isFocused = focusedTextarea === name
    const isLabelFloating = isFocused || hasValue

    return (
      <div className="relative">
        <textarea
          name={name}
          value={formData[name] as string}
          onChange={handleChange}
          onFocus={() => setFocusedTextarea(name)}
          onBlur={() => setFocusedTextarea(null)}
          placeholder={isLabelFloating ? placeholder : ''}
          rows={rows}
          maxLength={maxLength}
          className={`w-full px-4 py-3 ${isLabelFloating ? 'pt-6' : 'pt-3'} border-2 rounded-lg font-sans focus:outline-none focus:border-primary-500 transition duration-200 bg-white resize-none ${errors[name] ? 'border-red-500 focus:border-red-500' : 'border-gray-300'
            }`}
        />
        <label
          className={`absolute left-3 transition-all duration-200 pointer-events-none bg-white px-2 ${isLabelFloating
              ? '-top-3 text-sm text-primary-600 font-medium'
              : 'top-3 text-base text-gray-500'
            }`}
        >
          {label}
        </label>
        {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name]}</p>}
      </div>
    )
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/products')}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            title="Back to products"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Add New Product</h1>
            <p className="text-gray-600 mt-1">Fill in the details below to add a new product</p>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6 overflow-x-auto">
        <div className="flex border-b border-gray-200">
          {tabs.map((tab, index) => {
            const isClickable = index <= maxCompletedTab || index === activeTab
            return (
              <button
                key={index}
                type="button"
                disabled={!isClickable || isSavingTab}
                onClick={() => handleTabClick(index)}
                className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === index
                    ? 'text-primary-600 border-b-2 border-primary-600 font-bold'
                    : isClickable
                    ? 'text-gray-600 hover:text-gray-900'
                    : 'text-gray-300 cursor-not-allowed opacity-50'
                }`}
              >
                {tab}
              </button>
            )
          })}
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} noValidate>
        {/* Tab: Basic Information */}
        {tabs[activeTab] === 'Basic Information' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Basic Information</h2>

            <TextField
              label="Product Name *"
              type="text"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              placeholder="Product Name"
              error={errors.productName}
              maxLength={100}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Type</label>
              <div className="flex gap-4">
                <RadioButton
                  label="Simple"
                  name="productType"
                  value="simple"
                  checked={formData.productType === 'simple'}
                  onChange={() => handleRadioChange('productType', 'simple')}
                />
                <RadioButton
                  label="Variable"
                  name="productType"
                  value="variable"
                  checked={formData.productType === 'variable'}
                  onChange={() => handleRadioChange('productType', 'variable')}
                />
                <RadioButton
                  label="Digital"
                  name="productType"
                  value="digital"
                  checked={formData.productType === 'digital'}
                  onChange={() => handleRadioChange('productType', 'digital')}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <TextField
                label="SKU *"
                type="text"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                placeholder="SKU-001"
                error={errors.sku}
                maxLength={50}
              />

              <TextField
                label="Barcode"
                type="text"
                name="barcode"
                value={formData.barcode}
                onChange={handleChange}
                placeholder="123456789"
                maxLength={50}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <TextField
                label="Brand"
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                placeholder="Brand Name"
                maxLength={100}
              />

              <SelectBox
                label="Category *"
                name="category"
                value={formData.category}
                onChange={handleChange}
                options={[
                  { value: '', label: 'Select Category' },
                  ...categories
                ]}
                error={errors.category}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <SelectBox
                label="Sub Category"
                name="subCategory"
                value={formData.subCategory}
                onChange={handleChange}
                options={[
                  { value: '', label: 'Select Sub Category' },
                  ...subCategories
                ]}
              />

              <TextField
                label="Tags"
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="tag1, tag2, tag3"
                maxLength={200}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <TextField
                label="HSN Code"
                type="text"
                name="hsnCode"
                value={formData.hsnCode}
                onChange={handleChange}
                placeholder="12345678"
                maxLength={20}
              />

              <TextField
                label="GST Rate (%)"
                type="number"
                name="gstRate"
                value={formData.gstRate}
                onChange={handleChange}
                placeholder="18"
                step="0.01"
                maxLength={6}
              />

              <TextField
                label="Country of Origin"
                type="text"
                name="countryOfOrigin"
                value={formData.countryOfOrigin}
                onChange={handleChange}
                placeholder="India"
                maxLength={100}
              />
            </div>

            <TextField
              label="Manufacturer Name"
              type="text"
              name="manufacturerName"
              value={formData.manufacturerName}
              onChange={handleChange}
              placeholder="Manufacturer"
              maxLength={100}
            />
          </div>
        )}

        {/* Tab: Description */}
        {tabs[activeTab] === 'Description' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>

            {renderFloatingTextArea('Short Description', 'shortDescription', 'Brief overview', 2, 500)}
            {renderFloatingTextArea('Full Description', 'fullDescription', 'Complete details', 3, 2000)}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Key Features</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={currentFeature}
                  onChange={(e) => setCurrentFeature(e.target.value)}
                  placeholder="Add a feature"
                  maxLength={100}
                  className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyFeature())}
                />
                <button
                  type="button"
                  onClick={addKeyFeature}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Add
                </button>
              </div>
              {formData.keyFeatures.length > 0 && (
                <ul className="space-y-2">
                  {formData.keyFeatures.map((feature, index) => (
                    <li key={index} className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-lg">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-primary-600 rounded-full"></span>
                        {feature}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeKeyFeature(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Specifications</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={currentSpecKey}
                  onChange={(e) => setCurrentSpecKey(e.target.value)}
                  placeholder="Key (e.g., Weight)"
                  maxLength={50}
                  className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                />
                <input
                  type="text"
                  value={currentSpecValue}
                  onChange={(e) => setCurrentSpecValue(e.target.value)}
                  placeholder="Value (e.g., 500g)"
                  maxLength={100}
                  className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSpecification())}
                />
                <button
                  type="button"
                  onClick={addSpecification}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Add
                </button>
              </div>
              {formData.specifications.length > 0 && (
                <div className="space-y-2">
                  {formData.specifications.map((spec, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-lg">
                      <span><strong>{spec.key}:</strong> {spec.value}</span>
                      <button
                        type="button"
                        onClick={() => removeSpecification(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab: Images & Media */}
        {tabs[activeTab] === 'Images & Media' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Images & Media</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Thumbnail Image *</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleThumbnailChange}
                  className="hidden"
                  id="thumbnail-upload"
                />
                <label htmlFor="thumbnail-upload" className="cursor-pointer">
                  {formData.thumbnailImage ? (
                    <div className="text-green-600">
                      <svg className="w-10 h-10 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <p>{formData.thumbnailImage.name}</p>
                    </div>
                  ) : (
                    <>
                      <svg className="w-10 h-10 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-gray-600">Click to upload thumbnail</p>
                    </>
                  )}
                </label>
              </div>
              {errors.thumbnailImage && <p className="text-red-500 text-sm mt-1">{errors.thumbnailImage}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gallery Images</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleGalleryChange}
                  className="hidden"
                  id="gallery-upload"
                />
                <label htmlFor="gallery-upload" className="cursor-pointer">
                  <svg className="w-10 h-10 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-600">Click to upload multiple images</p>
                </label>
              </div>
              {formData.galleryImages.length > 0 && (
                <div className="mt-3">
                  <p className="text-sm text-gray-600 mb-2">{formData.galleryImages.length} file(s) selected</p>
                  <div className="grid grid-cols-4 gap-2">
                    {formData.galleryImages.map((file, idx) => (
                      <div key={idx} className="text-xs bg-gray-50 px-2 py-1 rounded truncate">
                        {file.name}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <TextField
              label="Product Video URL"
              type="url"
              name="productVideoUrl"
              value={formData.productVideoUrl}
              onChange={handleChange}
              placeholder="https://youtube.com/..."
              maxLength={500}
            />
          </div>
        )}

        {/* Tab: Pricing */}
        {tabs[activeTab] === 'Pricing' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Pricing</h2>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <h3 className="font-semibold text-blue-900 mb-3">🛍 B2C Pricing</h3>
              <div className="grid grid-cols-2 gap-4">
                <TextField
                  label="MRP *"
                  type="number"
                  name="mrp"
                  value={formData.mrp}
                  onChange={handleChange}
                  placeholder="999.00"
                  step="0.01"
                  error={errors.mrp}
                  maxLength={15}
                />

                <TextField
                  label="Selling Price *"
                  type="number"
                  name="sellingPrice"
                  value={formData.sellingPrice}
                  onChange={handleChange}
                  placeholder="799.00"
                  step="0.01"
                  error={errors.sellingPrice}
                  maxLength={15}
                />
              </div>

              <div className="mt-4">
                <TextField
                  label="Special Price"
                  type="number"
                  name="specialPrice"
                  value={formData.specialPrice}
                  onChange={handleChange}
                  placeholder="699.00"
                  step="0.01"
                  maxLength={15}
                />
              </div>

              {formData.mrp && formData.sellingPrice && (
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Discount:</strong> {calculateDiscount()}%
                  </p>
                </div>
              )}
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-orange-900">💼 B2B Pricing</h3>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="enableB2BPricing"
                    checked={formData.enableB2BPricing}
                    onChange={handleChange}
                    className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm font-medium text-gray-700">Enable B2B Pricing</span>
                </label>
              </div>

              {formData.enableB2BPricing && (
                <div className="grid grid-cols-2 gap-4">
                  <TextField
                    label="Minimum Order Quantity *"
                    type="number"
                    name="moq"
                    value={formData.moq}
                    onChange={handleChange}
                    placeholder="10"
                    error={errors.moq}
                    maxLength={8}
                  />

                  <TextField
                    label="Base Wholesale Price *"
                    type="number"
                    name="baseWholesalePrice"
                    value={formData.baseWholesalePrice}
                    onChange={handleChange}
                    placeholder="599.00"
                    step="0.01"
                    error={errors.baseWholesalePrice}
                    maxLength={15}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab: Shipping */}
        {tabs[activeTab] === 'Shipping' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Shipping Information</h2>

            <div className="grid grid-cols-4 gap-4">
              <TextField
                label="Weight (kg)"
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                placeholder="1.5"
                step="0.01"
                maxLength={10}
              />

              <TextField
                label="Length (cm)"
                type="number"
                name="length"
                value={formData.length}
                onChange={handleChange}
                placeholder="20"
                step="0.1"
                maxLength={10}
              />

              <TextField
                label="Width (cm)"
                type="number"
                name="width"
                value={formData.width}
                onChange={handleChange}
                placeholder="15"
                step="0.1"
                maxLength={10}
              />

              <TextField
                label="Height (cm)"
                type="number"
                name="height"
                value={formData.height}
                onChange={handleChange}
                placeholder="10"
                step="0.1"
                maxLength={10}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <SelectBox
                label="Shipping Class"
                name="shippingClass"
                value={formData.shippingClass}
                onChange={handleChange}
                options={[
                  { value: '', label: 'Select Shipping Class' },
                  ...shippingClasses
                ]}
              />

              <TextField
                label="Estimated Delivery Days"
                type="number"
                name="estimatedDeliveryDays"
                value={formData.estimatedDeliveryDays}
                onChange={handleChange}
                placeholder="5"
                maxLength={4}
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                name="freeShipping"
                checked={formData.freeShipping}
                onChange={handleChange}
                className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <label className="ml-3 text-sm font-medium text-gray-700">
                Free Shipping
              </label>
            </div>
          </div>
        )}

        {/* Tab: Availability */}
        {tabs[activeTab] === 'Availability' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Product Availability</h2>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Available For</label>
              <div className="space-y-2">
                <Checkbox
                  label="B2C (Business to Consumer)"
                  name="availableForB2C"
                  checked={formData.availableForB2C}
                  onChange={handleChange}
                />
                <Checkbox
                  label="B2B (Business to Business)"
                  name="availableForB2B"
                  checked={formData.availableForB2B}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Status</label>
              <div className="flex gap-4">
                <RadioButton
                  label="Draft"
                  name="productStatus"
                  value="draft"
                  checked={formData.productStatus === 'draft'}
                  onChange={() => handleRadioChange('productStatus', 'draft')}
                />
                <RadioButton
                  label="Active"
                  name="productStatus"
                  value="active"
                  checked={formData.productStatus === 'active'}
                  onChange={() => handleRadioChange('productStatus', 'active')}
                />
                <RadioButton
                  label="Inactive"
                  name="productStatus"
                  value="inactive"
                  checked={formData.productStatus === 'inactive'}
                  onChange={() => handleRadioChange('productStatus', 'inactive')}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center mb-3">
                  <input
                    type="checkbox"
                    name="returnable"
                    checked={formData.returnable}
                    onChange={handleChange}
                    className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">Returnable</span>
                </label>
                {formData.returnable && (
                  <TextField
                    label="Return Days"
                    type="number"
                    name="returnDays"
                    value={formData.returnDays}
                    onChange={handleChange}
                    placeholder="7"
                    maxLength={4}
                  />
                )}
              </div>

              <TextField
                label="Warranty (Months)"
                type="number"
                name="warranty"
                value={formData.warranty}
                onChange={handleChange}
                placeholder="12"
                maxLength={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <TextField
                label="Lead Time (Days - B2B)"
                type="number"
                name="leadTime"
                value={formData.leadTime}
                onChange={handleChange}
                placeholder="3"
                maxLength={4}
              />

              <div>
                <label className="flex items-center mb-3">
                  <input
                    type="checkbox"
                    name="creditAvailable"
                    checked={formData.creditAvailable}
                    onChange={handleChange}
                    className="w-5 h-5 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <span className="ml-3 text-sm font-medium text-gray-700">Credit Available (B2B)</span>
                </label>
                {formData.creditAvailable && (
                  <TextField
                    label="Credit Days"
                    type="number"
                    name="creditDays"
                    value={formData.creditDays}
                    onChange={handleChange}
                    placeholder="30"
                    maxLength={4}
                  />
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab: Variants */}
        {tabs[activeTab] === 'Variants' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Variants</h2>

            {formData.productType !== 'variable' ? (
              <div className="text-center py-8 text-gray-500">
                <p>Variants are only available for Variable products.</p>
                <p className="text-sm mt-2">Go to Basic Information tab and select "Variable" as Product Type.</p>
              </div>
            ) : (
              <>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-3">Step 1 - Add Attributes</h3>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={currentAttributeName}
                      onChange={(e) => setCurrentAttributeName(e.target.value)}
                      placeholder="Attribute Name (e.g., Color)"
                      maxLength={50}
                      className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                    />
                    <input
                      type="text"
                      value={currentAttributeValues}
                      onChange={(e) => setCurrentAttributeValues(e.target.value)}
                      placeholder="Values (comma separated)"
                      maxLength={200}
                      className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                    />
                    <button
                      type="button"
                      onClick={addAttribute}
                      className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      + Add
                    </button>
                  </div>
                  {formData.attributes.length > 0 && (
                    <div className="space-y-2">
                      {formData.attributes.map((attr, index) => (
                        <div key={index} className="flex items-center justify-between bg-white px-4 py-2 rounded-lg">
                          <span>
                            <strong>{attr.name}:</strong> {attr.values.join(', ')}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeAttribute(index)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {formData.attributes.length > 0 && (
                  <>
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={generateVariants}
                        className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-semibold"
                      >
                        Generate Variants
                      </button>
                    </div>

                    {formData.variants.length > 0 && (
                      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <h3 className="font-semibold text-green-900 mb-3">Step 2 - Configure Variants</h3>
                        <div className="space-y-4">
                          {formData.variants.map((variant, index) => (
                            <div key={index} className="bg-white p-4 rounded-lg border border-gray-200">
                              <h4 className="font-medium text-gray-900 mb-3">
                                {Object.entries(variant.attributes).map(([k, v]) => `${k}: ${v}`).join(' / ')}
                              </h4>
                              <div className="grid grid-cols-3 gap-3">
                                <input
                                  type="text"
                                  value={variant.sku}
                                  onChange={(e) => updateVariant(index, 'sku', e.target.value)}
                                  placeholder="Variant SKU"
                                  maxLength={50}
                                  className="px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                                />
                                <input
                                  type="number"
                                  value={variant.price}
                                  onChange={(e) => updateVariant(index, 'price', e.target.value)}
                                  placeholder="Price"
                                  step="0.01"
                                  maxLength={15}
                                  className="px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                                />
                                <input
                                  type="number"
                                  value={variant.moq}
                                  onChange={(e) => updateVariant(index, 'moq', e.target.value)}
                                  placeholder="MOQ (B2B)"
                                  maxLength={8}
                                  className="px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </>
            )}
          </div>
        )}

        {/* Tab: SEO */}
        {tabs[activeTab] === 'SEO' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">SEO Section</h2>

            <TextField
              label="URL Slug"
              type="text"
              name="urlSlug"
              value={formData.urlSlug}
              onChange={handleChange}
              placeholder="product-name"
              maxLength={200}
            />

            <TextField
              label="Meta Title"
              type="text"
              name="metaTitle"
              value={formData.metaTitle}
              onChange={handleChange}
              placeholder="SEO Title"
              maxLength={70}
            />

            {renderFloatingTextArea('Meta Description', 'metaDescription', 'SEO meta description', 2, 160)}

            <TextField
              label="Meta Keywords"
              type="text"
              name="metaKeywords"
              value={formData.metaKeywords}
              onChange={handleChange}
              placeholder="keyword1, keyword2"
              maxLength={500}
            />
          </div>
        )}

        {/* Form Actions */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
          <div className="flex items-center justify-between">
            <div className="flex gap-3">
              {activeTab > 0 && (
                <button
                  type="button"
                  disabled={isSavingTab}
                  onClick={() => handleTabClick(activeTab - 1)}
                  className="px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  ← Previous
                </button>
              )}
            </div>
            <div className="flex gap-3">
              {/* <button
                type="button"
                onClick={() => navigate('/products')}
                className="px-8 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button> */}
              {activeTab < tabs.length - 1 ? (
                <button
                  type="button"
                  disabled={isSavingTab}
                  onClick={() => handleTabClick(activeTab + 1)}
                  className="px-8 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  {isSavingTab ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                  ) : (
                    'Save and Next'
                  )}
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting || isSavingTab}
                  className="px-8 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded-lg font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Saving...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Add Product
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default AddProduct
