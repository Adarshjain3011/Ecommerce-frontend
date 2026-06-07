import React from 'react';
import { FieldError, Merge, FieldErrorsImpl } from 'react-hook-form';

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  colSize?: number;
  error?: string | FieldError | Merge<FieldError, FieldErrorsImpl<any>>;
  register?: any;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, colSize = 12, error, register, name, ...props }) => {
  const colSpanClass = `col-span-12 md:col-span-${colSize}`;
  const errorMessage = typeof error === 'string' ? error : error?.message;
  
  return (
    <div className={colSpanClass}>
      <label className="flex items-center font-sans cursor-pointer">
        <input 
          type="checkbox" 
          name={name}
          className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 focus:ring-2" 
          {...(register && name ? register(name) : {})}
          {...props} 
        />
        <span className="ml-3 text-sm font-medium text-gray-700">{label}</span>
      </label>
      {errorMessage && <p className="mt-1 text-sm text-red-600">{errorMessage}</p>}
    </div>
  );
};

export default Checkbox;
