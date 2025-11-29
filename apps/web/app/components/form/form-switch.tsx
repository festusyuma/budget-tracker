import { useFormContext } from 'react-hook-form';

import { cn } from '@/app/utils';

import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { Switch } from '../ui/switch';

interface SwitchProps {
  name: string;
  label?: string;
}

export const FormSwitch = (props: SwitchProps) => {
  const form = useFormContext();

  return (
    <FormField
      control={form?.control}
      name={props.name}
      render={({ field }) => (
        <FormItem className={cn('flex flex-col gap-1 space-y-2 w-full')}>
          {props.label && (
            <FormLabel htmlFor={props.name}>{props.label}</FormLabel>
          )}
          <FormControl>
            <Switch id={props.name} {...field} />
          </FormControl>
          <FormMessage className="text-xs text-red-600 font-medium" />
        </FormItem>
      )}
    />
  );
};
