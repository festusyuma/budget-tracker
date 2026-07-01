import { InputHTMLAttributes, ReactNode } from 'react';

export type BooleanParam = 'true' | 'false';

export enum ButtonType {
  SUBMIT = 'submit',
  BUTTON = 'button',
  RESET = 'reset',
}

export enum FormType {
  EMAIL = 'email',
  TEXT = 'text',
  NUMBER = 'number',
  TEL = 'tel',
  TIME = 'time',
  DATE = 'date',
  CHECKBOX = 'checkbox',
  RADIO = 'radio',
  PASSWORD = 'password',
  HIDDEN = 'hidden',
}

export interface IconProps {
  className?: string;
  primaryColor?: string;
  secondaryColor?: string;
  onClick?: () => void;
}

export enum ModalSize {
  MD = 'md',
  LG = 'lg',
  XL = 'xl',
  XS = 'xs',
  SM = 'sm',
}

export type FormInputProps = {
  name: string;
  className?: string;
  label?: string;
  placeholder?: string;
  correct?: string;
  inputClassName?: string;
  icon?: ReactNode;
} & InputHTMLAttributes<HTMLInputElement>;

export interface FormTextAreaProp {
  label?: string;
  children: string;
  w?: string;
  className?: string;
}

export interface SelectListProps {
  label: string;
  value: string;
}

export type FormInputValue = string | number | readonly string[] | undefined;

export interface MenuItem {
  label: string;
  value: string;
  url?: string;
  active?: boolean;
  previous?: boolean;
}

export interface ModalProps {
  open: boolean;
  onClose?: () => void;
}

export const naira = '₦';

export interface PageParams<
  T = Record<string, string>,
  S = Record<string, string>
> {
  params: Promise<T>;
  searchParams: Promise<S>;
}
