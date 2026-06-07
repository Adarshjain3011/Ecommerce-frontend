import React, { useState, useEffect, useRef } from 'react';

export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | { message?: string };
  colSize?: number;
  register?: any;
  name?: string;
}

const TextField: React.FC<TextFieldProps> = ({ label, error, colSize = 12, register, name, ...props }) => {
  const colSpanMap: Record<number, string> = {
    1: 'col-span-1 md:col-span-1',
    2: 'col-span-1 md:col-span-2',
    3: 'col-span-1 md:col-span-3',
    4: 'col-span-1 md:col-span-4',
    5: 'col-span-1 md:col-span-5',
    6: 'col-span-1 md:col-span-6',
    7: 'col-span-1 md:col-span-7',
    8: 'col-span-1 md:col-span-8',
    9: 'col-span-1 md:col-span-9',
    10: 'col-span-1 md:col-span-10',
    11: 'col-span-1 md:col-span-11',
    12: 'col-span-1 md:col-span-12',
  };
  const colSpanClass = colSpanMap[colSize] || colSpanMap[12];
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [hasValue, setHasValue] = useState(false);
  
  // Check input value on mount and updates
  useEffect(() => {
    const checkValue = () => {
      if (inputRef.current) {
        setHasValue(inputRef.current.value !== '' && inputRef.current.value !== null && inputRef.current.value !== undefined);
      }
    };
    
    checkValue();
    const timer = setTimeout(checkValue, 100);
    
    return () => clearTimeout(timer);
  }, [props.defaultValue, props.value]);
  
  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    if (props.onFocus) props.onFocus(e);
  };
  
  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);
    setHasValue(e.target.value !== '' && e.target.value !== null && e.target.value !== undefined);
    if (props.onBlur) props.onBlur(e);
  };
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setHasValue(e.target.value !== '' && e.target.value !== null && e.target.value !== undefined);
    if (props.onChange) props.onChange(e);
    if (registerProps.onChange) registerProps.onChange(e);
  };
  
  const isLabelFloating = isFocused || hasValue;
  
  const registerProps = register && name ? register(name) : {};
  
  // Merge refs from register with our internal ref
  const mergedRef = (element: HTMLInputElement) => {
    inputRef.current = element;
    if (registerProps.ref) {
      if (typeof registerProps.ref === 'function') {
        registerProps.ref(element);
      } else {
        registerProps.ref.current = element;
      }
    }
  };
  
  return (
  <div className={`${colSpanClass} relative`}>
    <input
      name={name}
      {...props}
      {...registerProps}
      ref={mergedRef}
      className={`w-full px-4 py-3 border-2 border-gray-300 rounded-lg font-sans focus:outline-none focus:border-primary transition duration-200 bg-white ${
        error ? 'border-red-500 focus:border-red-500' : ''
      }`}
      onFocus={handleFocus}
      onBlur={(e) => {
        handleBlur(e);
        if (registerProps.onBlur) registerProps.onBlur(e);
      }}
      onChange={handleChange}
    />
    {label && (
      <label
        className={`absolute left-3 transition-all duration-200 pointer-events-none bg-white px-2 ${
          isLabelFloating
            ? '-top-3 text-sm text-primary font-medium'
            : 'top-3 text-base text-gray-500'
        }`}
      >
        {label}
      </label>
    )}
    <div className="h-5">
      {typeof error === 'string' && error && (
        <span className="text-sm text-red-500 block">{error}</span>
      )}
      {typeof error === 'object' && error?.message && (
        <span className="text-sm text-red-500 block">{error.message}</span>
      )}
    </div>
  </div>
  );
};

export default TextField;
