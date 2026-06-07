import React from 'react';

export interface RadioButtonProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const RadioButton: React.FC<RadioButtonProps> = ({ label, ...props }) => (
  <label className="inline-flex items-center mr-4 font-sans">
    <input type="radio" className="form-radio text-primary" {...props} />
    <span className="ml-2">{label}</span>
  </label>
);

export default RadioButton;
