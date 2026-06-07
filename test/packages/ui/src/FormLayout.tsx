import React, { forwardRef, useImperativeHandle, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import TextField from './TextField';
import SelectBox from './SelectBox';
import Checkbox from './Checkbox';
import RadioButton from './RadioButton';
import Button from './Button';

export interface FormField {
  label: string;
  name: string;
  type?: 'text' | 'email' | 'password' | 'select' | 'checkbox' | 'radio' | 'file';
  placeholder?: string;
  maxLength?: number;
  defaultValue?: any;
  disabled?: boolean;
  options?: { value: string; label: string }[];
  onBlur?: (e: React.FocusEvent<any>, setError: any) => void;
  onChange?: (e: React.ChangeEvent<any>) => void;
}

export interface FormLayoutProps {
  formFields: FormField[];
  defaultValue?: Record<string, any>;
  schema: any;
  onSubmit: (data: any, setError: any) => void;
  submitButtonText?: string;
  colConfig?: Record<string, number>;
  config?: Record<string, any>;
  buttonConfig?: Record<string, any>;
  isLoading?: boolean;
}

const FormLayout = forwardRef<any, FormLayoutProps>(({
  formFields,
  defaultValue = {},
  schema,
  onSubmit,
  submitButtonText = 'Submit',
  colConfig = {},
  config = {},
  buttonConfig = {},
  isLoading = false
}, ref) => {
  const {
    register,
    handleSubmit,
    resetField,
    reset,
    formState: { errors },
    setError,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { ...defaultValue },
  });

  useEffect(() => {
    reset(defaultValue);
  }, [defaultValue, reset]);

  useImperativeHandle(ref, () => ({
    resetField: (name: string) => resetField(name),
  }));

  const onFormSubmit = (data: any) => {
    onSubmit(data, setError);
  };

  return (
    <div className="custom_form">
      <form onSubmit={handleSubmit(onFormSubmit)} noValidate>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
          {formFields.map(({ label, name, type = 'text', placeholder, maxLength, defaultValue, disabled, options, onBlur, onChange }) => {
            const commonProps = {
              label,
              name,
              register,
              error: errors[name]?.message,
              defaultValue,
              disabled,
              maxLength,
              placeholder,
              colSize: colConfig[name],
              onBlur: onBlur ? (e: any) => onBlur(e, setError) : undefined,
              onChange: onChange ? (e: any) => onChange(e) : undefined
            };
            const shouldShowTitle = config.key === name;
            return (
              <React.Fragment key={name}>
                {shouldShowTitle && (
                  <h2 className="col-span-12 md:col-span-12 mb-3 font-bold text-md text-gray-800">
                    {config.title}
                  </h2>
                )}
                {type === 'select' ? (
                  <SelectBox options={options || []} {...commonProps} />
                ) : type === 'checkbox' ? (
                  <Checkbox {...commonProps} />
                ) : type === 'radio' ? (
                  <RadioButton {...commonProps} />
                ) : (
                  <TextField type={type} {...commonProps} />
                )}
              </React.Fragment>
            );
          })}
        </div>
        {!buttonConfig.isHide && (
          <div className={`mt-2 text-${buttonConfig.align || 'center'}`}>
            <Button
              type="submit"
              variant={buttonConfig.variant || 'primary'}
              disabled={isLoading}
              className={[
                'py-4 text-lg font-bold rounded-xl transition-all duration-300',
                buttonConfig.className,
                isLoading ? 'opacity-50 cursor-not-allowed' : ''
              ].filter(Boolean).join(' ')}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2">
                  <svg className="animate-spin w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  <span>{buttonConfig.loadingText || 'Processing...'}</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  {buttonConfig.icon && <span>{buttonConfig.icon}</span>}
                  <span>{buttonConfig.title || submitButtonText}</span>
                </div>
              )}
            </Button>
          </div>
        )}
      </form>
    </div>
  );
});

export default FormLayout;
