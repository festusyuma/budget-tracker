'use client';

import { useFormContext } from 'react-hook-form';

import { cn, FormInputProps } from '@/app/utils';

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { Input } from '../ui/input';

type Props = FormInputProps & {
  type?: 'text' | 'email' | 'number' | 'date';
  name?: string;
};

export function TextInput(props: Props) {
  const form = useFormContext();

  return (
    <FormField
      control={form?.control}
      name={props.name}
      render={({ field }) => (
        <FormItem
          className={cn(
            'flex flex-col gap-1 space-y-2 w-full',
            props.className
          )}
        >
          {props.label && <FormLabel>{props.label}</FormLabel>}

          <div className="flex flex-col relative my-0">
            {props.icon && (
              <div className="absolute top-2.5 w-fit h-fit left-2 flex items-center justify-center cursor-pointer text-grey2 xl:text-base text-sm z-20">
                {props.icon}
              </div>
            )}
            <FormControl>
              <Input
                type={props.type ?? 'text'}
                id={props.name}
                placeholder={props.placeholder}
                className={cn(
                  `${
                    props.icon ? 'pl-9' : 'pl-3 pr-3'
                  } py-2.5 border focus:border-button text-sm text-black outline-0 border-grey rounded-xl font-inter`,
                  props.inputClassName
                )}
                {...field}
                disabled={props.disabled}
                readOnly={props.readOnly}
              />
            </FormControl>
          </div>

          <FormMessage className="text-xs text-red-600" />
        </FormItem>
      )}
    />
  );
}
