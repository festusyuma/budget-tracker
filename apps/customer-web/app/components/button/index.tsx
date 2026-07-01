'use client';

import { FC, ReactNode } from 'react';

import { cn } from '@/app/utils';

interface ButtonProps {
  children: string | ReactNode;
  onClick?: () => void;
  className?: string;
  w?: string;
  loading?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  title?: string;
}

export const Button: FC<ButtonProps> = ({
  children,
  onClick,
  className,
  loading,
  disabled,
  type,
  title,
}) => {
  return (
    <button
      title={title}
      disabled={disabled ?? loading}
      onClick={onClick}
      type={type ?? 'submit'}
      className={cn(
        'flex items-center justify-center bg-button text-white py-3 px-5 font-medium text-sm rounded-xl text-center disabled:opacity-50 disabled:cursor-not-allowed font-inter',
        className
      )}
    >
      {loading ? (
        <p className="flex m-0 p-0 justify-center item-center animate-spin h-4 w-4 rounded-full border-t-2 border-primary" />
      ) : (
        children
      )}
    </button>
  );
};
