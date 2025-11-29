'use client';

import { ChevronDownIcon } from '@radix-ui/react-icons';
import { Key, useState } from 'react';
import { useFormContext } from 'react-hook-form';

import { cn } from '@/app/utils';

import { CheckedIcon } from '../icons/checked';
import { Command, CommandGroup, CommandItem, CommandList } from '../ui/command';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { InputWrapper } from './input-wrapper';
import { SelectItem } from './types';

type FormProps<T extends Key> = {
  name: string;
  className?: string;
  label?: string;
  placeholder?: string;
  items: Array<SelectItem<T>>;
  contentHeight?: string;
};

export function SelectInput<T extends Key>(props: FormProps<T>) {
  const form = useFormContext<{ [key: string]: T | string }>();
  const [open, setOpen] = useState(false);

  const value = form.watch(props.name);

  return (
    <FormField
      control={form?.control}
      name={props.name}
      render={({ field }) => (
        <FormItem
          className={cn(
            'flex flex-col space-y-2 gap-1 w-full',
            props.className
          )}
        >
          {props.label && <FormLabel>{props.label}</FormLabel>}
          <Popover open={open} onOpenChange={setOpen} modal={true}>
            <PopoverTrigger>
              <FormControl>
                <InputWrapper
                  className={cn(
                    'justify-between py-3 px-5 bg-[#0F8ECD1A] rounded-full border-none focus:outline-none focus:border-none',
                    !field.value && 'text-muted-foreground'
                  )}
                  role={'combobox'}
                  focus={open}
                >
                  <p className="text-button font-semibold text-nowrap">
                    {field.value
                      ? props.items.find((item) => item.value === field.value)
                          ?.label
                      : props.placeholder}
                  </p>
                  <ChevronDownIcon className="ml-4 h-5 w-5 shrink-0 text-button" />
                </InputWrapper>
              </FormControl>
            </PopoverTrigger>

            <PopoverContent
              align="end"
              className="bg-white border-none rounded-xl p-2 w-[12rem]"
            >
              <Command>
                <CommandGroup>
                  <CommandList style={{ maxHeight: props.contentHeight }}>
                    {props.items?.map((item) => (
                      <CommandItem
                        value={item.keywords.join(', ')}
                        key={item.value}
                        onSelect={() => {
                          form?.setValue(props.name, item.value, {
                            shouldValidate: true,
                          });
                          setOpen(false);
                        }}
                        className={` ${
                          item.value === value
                            ? 'bg-[#0F8ECD1A] text-button rounded-full'
                            : 'hover:text-button hover:bg-[#0F8ECD1A] hover:rounded-full text-grey2'
                        } px-3 py-2 font-semibold cursor-pointer mb-2 last-of-type:mb-0`}
                      >
                        <div className="w-full flex justify-between gap-4">
                          {item?.label}

                          {item.value === value && <CheckedIcon />}
                        </div>
                      </CommandItem>
                    ))}
                  </CommandList>
                </CommandGroup>
              </Command>
            </PopoverContent>
          </Popover>
          <FormMessage className={'text-xs font-medium text-red-600'} />
        </FormItem>
      )}
    />
  );
}
