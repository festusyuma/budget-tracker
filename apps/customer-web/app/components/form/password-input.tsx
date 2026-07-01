'use client';

import { EyeClosedIcon, EyeOpenIcon } from '@radix-ui/react-icons';
import { ReactNode, useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { cn } from '@/app/utils';

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { InputWrapper } from './input-wrapper';

type FormProps<TP extends string> = {
  name: TP;
  className?: string;
  label?: string;
  placeholder?: string;
  inputClassName?: string;
  icon?: ReactNode;
};

export function PasswordInput<TP extends string>(props: FormProps<TP>) {
  const [hidden, setHidden] = useState(true);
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
          <div className="flex flex-col relative gap-1 w-full">
            {props.icon && (
              <div className="absolute top-2.5 w-fit h-fit left-2 flex items-center justify-center cursor-pointer text-grey2 xl:text-base text-sm z-20">
                {props.icon}
              </div>
            )}
            <FormControl>
              <InputWrapper
                className={cn(
                  `${
                    props.icon ? 'pl-9' : 'pl-3 pr-3'
                  } py-2.5 border text-sm text-black outline-0 border-grey rounded-xl font-inter`,
                  props.inputClassName
                )}
              >
                <input
                  id={props.name}
                  type={hidden ? 'password' : 'text'}
                  placeholder={props.placeholder}
                  className="w-full focus:outline-none"
                  {...field}
                />
                <span
                  className={'w-6 cursor-pointer mr-3'}
                  onClick={() => setHidden((prev) => !prev)}
                >
                  {hidden ? <EyeClosedIcon /> : <EyeOpenIcon />}
                </span>
              </InputWrapper>
            </FormControl>
          </div>

          <FormMessage className={'text-xs text-red-600 font-medium'} />
        </FormItem>
      )}
    />
  );
}
