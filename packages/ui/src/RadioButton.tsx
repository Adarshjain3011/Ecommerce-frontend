import React from 'react'

export interface RadioButtonProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
}

const RadioButton: React.FC<RadioButtonProps> = ({ label, ...props }) => (
  <label className="inline-flex items-center mr-4 font-sans cursor-pointer">
    <input type="radio" className="form-radio text-primary-600 focus:ring-primary-500" {...props} />
    <span className="ml-2 text-sm text-gray-700">{label}</span>
  </label>
)

export default RadioButton
