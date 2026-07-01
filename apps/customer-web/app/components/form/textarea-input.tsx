import { useFormContext } from 'react-hook-form';

import { cn } from '@/app/utils';

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { Textarea } from '../ui/textarea';
import { FormInputProps } from './types';

export function TextAreaInput(props: FormInputProps) {
  const form = useFormContext();

  return (
    <FormField
      control={form?.control}
      name={props.name}
      render={({ field }) => (
        <FormItem className={cn('flex flex-col gap-1 space-y-2 w-full')}>
          {props.label && <FormLabel>{props.label}</FormLabel>}
          <FormControl>
            <Textarea
              placeholder={props.placeholder}
              className={cn(
                'resize-none focus:border-button outline-none',
                props.className
              )}
              {...field}
              disabled={props.disabled}
              readOnly={props.readOnly}
            />
          </FormControl>
          <FormMessage className="text-xs text-red-600 font-medium" />
        </FormItem>
      )}
    />
  );
}
