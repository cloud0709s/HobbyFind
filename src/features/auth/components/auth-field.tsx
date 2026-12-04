'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

type AuthFieldProps = {
  id: string;
  label: string;
  type?: 'text' | 'password';
  placeholder: string;
  autoComplete: string;
  error?: string;
  hint?: string;
  value: string;
  onChange: (value: string) => void;
};

export function AuthField({
  id,
  label,
  type = 'text',
  placeholder,
  autoComplete,
  error,
  hint,
  value,
  onChange,
}: AuthFieldProps) {
  return (
    <div>
      <Label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </Label>
      <Input
        id={id}
        name={id}
        type={type}
        value={value}
        placeholder={placeholder}
        autoComplete={autoComplete}
        autoCapitalize="none"
        spellCheck={false}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
        className={cn(
          'mt-2 h-12 rounded-lg border-line px-4 text-base focus-visible:border-ink focus-visible:ring-0 focus-visible:ring-offset-0',
          error && 'border-danger focus-visible:border-danger',
        )}
      />
      {hint ? (
        <p id={`${id}-hint`} className="mt-1 text-xs text-ink-secondary">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
