import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Spinner } from './Spinner';

type Variant = 'success' | 'submit' | 'ghost' | 'default';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  loading?: boolean;
  children: ReactNode;
}

const variantClass: Record<Variant, string> = {
  success: 'btn-success',
  submit: 'btn-submit',
  ghost: 'btn-ghost',
  default: 'btn border-border bg-surface text-ink hover:bg-surface/70',
};

export function Button({
  variant = 'default',
  loading = false,
  children,
  className = '',
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`${variantClass[variant]} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <Spinner /> : children}
    </button>
  );
}
