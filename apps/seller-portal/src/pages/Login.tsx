import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { validationRules } from '@ecom-b2b/utils'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [emailErrors, setEmailErrors] = useState<string | undefined>()
  const [passwordErrors, setPasswordErrors] = useState<string | undefined>()
  const navigate = useNavigate()

  const validate = () => {
    let isValid = true
    const emailResult = validationRules.email.safeParse(email)
    if (!emailResult.success) {
      setEmailErrors(emailResult.error.issues[0].message)
      isValid = false
    } else {
      setEmailErrors(undefined)
    }

    const passwordResult = validationRules.password.safeParse(password)
    if (!passwordResult.success) {
      setPasswordErrors(passwordResult.error.issues[0].message)
      isValid = false
    } else {
      setPasswordErrors(undefined)
    }

    return isValid
  }

  const handleBlurEmail = () => {
    const emailResult = validationRules.email.safeParse(email)
    if (!emailResult.success) {
      setEmailErrors(emailResult.error.issues[0].message)
    } else {
      setEmailErrors(undefined)
    }
  }

  const handleBlurPassword = () => {
    const passwordResult = validationRules.password.safeParse(password)
    if (!passwordResult.success) {
      setPasswordErrors(passwordResult.error.issues[0].message)
    } else {
      setPasswordErrors(undefined)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('seller_token', 'demo_token')
      localStorage.setItem('seller_name', 'Demo Seller')
      navigate('/dashboard')
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-600 via-primary-700 to-purple-800 flex items-center justify-center p-4">
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-white rounded-2xl mb-4 shadow-xl">
            <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">Seller Portal</h1>
          <p className="text-primary-100">Sign in to manage your store</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    setEmailErrors(undefined)
                  }}
                  onBlur={handleBlurEmail}
                  maxLength={100}
                  className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    emailErrors ? 'border-red-500 focus:ring-primary-500' : 'border-gray-300'
                  }`}
                  placeholder="seller@example.com"
                />
              </div>
              {emailErrors && <p className="mt-1 text-sm text-red-600">{emailErrors}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setPasswordErrors(undefined)
                  }}
                  onBlur={handleBlurPassword}
                  maxLength={100}
                  className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                    passwordErrors ? 'border-red-500 focus:ring-primary-500' : 'border-gray-300'
                  }`}
                  placeholder="••••••••"
                />
              </div>
              {passwordErrors && <p className="mt-1 text-sm text-red-600">{passwordErrors}</p>}
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                  Remember me
                </label>
              </div>
              <button type="button" className="text-sm font-medium text-primary-600 hover:text-primary-700">
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors disabled:bg-primary-300"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing in...
                </span>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button className="font-medium text-primary-600 hover:text-primary-700">
                Register as a Seller
              </button>
            </p>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-primary-100 text-sm mt-8">
          © 2026 ECOM B2B. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Login

