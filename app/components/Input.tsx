import { memo } from 'react';

import { cn } from '@/lib/utils';

import type { UseFormRegisterReturn } from 'react-hook-form';

type InputProps = {
  type: 'text' | 'email' | 'tel' | 'search';
  placeholder: string;
  error?: string;
  registration?: UseFormRegisterReturn;
  label: string;
  name?: string;
  value?: string;
  children?: React.ReactNode;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const Input = ({
  type,
  label,
  placeholder,
  error,
  registration,
  name = registration?.name,
  onChange,
  value,
  children,
  ...rest
}: InputProps): React.JSX.Element => {
  return (
    <div className='w-full'>
      <label htmlFor={name} className='mb-2 flex'>
        {label}
      </label>
      <div className='relative'>
        <input
          id={name}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className={cn(
            `w-full border border-darkBlue bg-transparent p-2 transition-[border-color] duration-0 dark:border-white ${
              error ? 'border-rose-400 dark:border-rose-400' : ''
            }`,
          )}
          type={type}
          placeholder={placeholder}
          autoComplete='off'
          onChange={onChange}
          value={value}
          {...registration}
          {...rest}
        />
        {children}
      </div>

      {error && (
        <span
          role='alert'
          id={`${name}-error`}
          className='error-message mt-1 flex text-sm text-rose-400'
        >
          {error}
        </span>
      )}
    </div>
  );
};

export default memo(Input);
