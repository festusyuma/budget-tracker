'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { login } from '@/api/requests';
import { useMutation } from '@/app/_hooks/util/use-mutation';

import { Button } from './components/button';
import { PasswordInput } from './components/form/password-input';
import { TextInput } from './components/form/text-input';
import { EmailIcon } from './components/icons/email';
import { LogoIcon } from './components/icons/logo-icon';
import { PasswordIcon } from './components/icons/password';
import { Form } from './components/ui/form';

const schema = z.object({
  email: z.email().min(1, 'Email is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type FormData = z.infer<typeof schema>;

export default function Index() {

   const { trigger } = useMutation(['login'], login, {});

  const handler = useForm<FormData>({
    mode: 'onChange',
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = (body: FormData) => void trigger({ body });

  return (
    <div className="flex w-full items-center justify-center min-h-screen">
      <div className="text-white flex justify-center items-center w-[422px]">
        <Form {...handler}>
          <form
            onSubmit={handler.handleSubmit(onSubmit)}
            className="bg-white p-8 rounded-3xl flex flex-col gap-6 items-center w-full"
          >
            <div className="flex flex-col gap-1.5 items-center justify-center">
              <LogoIcon />
              <p className="text-sm text-grey2 font-inter">
                Welcome! Please enter your details to log in
              </p>
            </div>

            <TextInput
              name="email"
              label="Email Address"
              placeholder="Email Address"
              icon={<EmailIcon />}
            />

            <PasswordInput
              name="password"
              label="Password"
              placeholder="Enter Password"
              icon={<PasswordIcon />}
            />

            <div className="flex justify-between items-center w-full">
              <div className="flex gap-2 items-center text-grey2">
                <input
                  type="checkbox"
                  id="remember"
                  className="accent-button w-4 h-4 cursor-pointer"
                />
                <label className="text-sm cursor-pointer" htmlFor="remember">
                  Remember me
                </label>
              </div>
            </div>

            <Button className="w-full" loading={handler.formState.isSubmitting}>
              Log in
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
