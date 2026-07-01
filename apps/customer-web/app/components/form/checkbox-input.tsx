import { useFormContext } from 'react-hook-form';

import { cn } from '@/app/utils';

import { FormInputProps } from './types';

export function CheckboxInput({
  label,
  name,
  className,
  ...props
}: FormInputProps) {
  const handler = useFormContext();

  return (
    <div className={'flex flex-col flex-nowrap w-fit gap-1 flex-shrink-0'}>
      <div className={cn('flex gap-2 items-center w-full', className)}>
        <input
          type="checkbox"
          className={cn('cursor-pointer w-4 h-4')}
          id={name}
          {...props}
          {...handler.register(name)}
        />
        {label && (
          <label
            htmlFor={name}
            className={cn('w-full font-medium cursor-pointer')}
          >
            {label}
          </label>
        )}
      </div>
    </div>
  );
}
