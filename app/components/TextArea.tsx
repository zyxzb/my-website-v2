import { cn } from '@/lib/utils';

import type { UseFormRegisterReturn } from 'react-hook-form';

type FormInputProps = {
  placeholder: string;
  error?: string;
  registration: UseFormRegisterReturn;
  label: string;
  rows: number;
};

const TextArea = ({
  label,
  placeholder,
  error,
  registration,
  rows,
  ...rest
}: FormInputProps): React.JSX.Element => {
  return (
    <div className='w-full'>
      <label htmlFor={registration.name} className='mb-2 flex'>
        {label}
      </label>
      <textarea
        id={registration.name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${registration.name}-error` : undefined}
        className={cn(
          `w-full border border-darkBlue bg-transparent p-2 align-top transition-[border-color] duration-0 dark:border-white ${error ? 'border-rose-400 dark:border-rose-400' : ''}`,
        )}
        placeholder={placeholder}
        autoComplete='off'
        rows={rows}
        {...registration}
        {...rest}
      />
      {error && (
        <span
          role='alert'
          id={`${registration.name}-error`}
          className='error-message mt-1 flex text-sm text-rose-400'
        >
          {error}
        </span>
      )}
    </div>
  );
};

export default TextArea;
