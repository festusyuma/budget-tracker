'use client';

import { Slot } from '@radix-ui/react-slot';
import { ComponentProps } from 'react';
import { useFormContext } from 'react-hook-form';

import { Button } from '../button';

type Props = ComponentProps<typeof Button>;

export function SubmitButton(props: Props) {
  const form = useFormContext();

  return (
    <Slot>
      <Button
        {...props}
        type={'submit'}
        loading={form.formState.isSubmitting}
        disabled={form.formState.isSubmitting}
      />
    </Slot>
  );
}
