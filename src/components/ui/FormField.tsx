import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'
import { useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

interface FieldLabelProps {
  htmlFor: string
  children: ReactNode
  optional?: boolean
  className?: string
}

export function FieldLabel({ htmlFor, children, optional = false, className }: FieldLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        'block text-[16px] font-semibold leading-[22px] text-[var(--ink-primary)]',
        className,
      )}
    >
      <span>{children}</span>
      {optional && (
        <span className="ml-2 text-[14px] font-normal text-[var(--ink-muted)]">(optional)</span>
      )}
    </label>
  )
}

interface FieldErrorProps {
  id: string
  message?: string
}

export function FieldError({ id, message }: FieldErrorProps) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="text-[15px] leading-[22px] text-[var(--status-error)]">
      {message}
    </p>
  )
}

const CONTROL_BASE =
  'w-full rounded-[4px] border bg-[var(--surface-canvas)] px-3.5 text-[16px] leading-[22px] text-[var(--ink-primary)] placeholder:text-[var(--ink-disabled)] transition-colors duration-[var(--duration-fast)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--accent-primary)] disabled:cursor-not-allowed disabled:border-[var(--border-divider)] disabled:bg-[var(--surface-raised)] disabled:text-[var(--ink-disabled)]'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean
}

export function Input({ hasError = false, className, ...props }: InputProps) {
  return (
    <input
      aria-invalid={hasError || undefined}
      className={cn(
        CONTROL_BASE,
        'min-h-[48px]',
        hasError
          ? 'border-[var(--status-error)]'
          : 'border-[var(--border-control)] hover:border-[var(--border-control-hover)]',
        className,
      )}
      {...props}
    />
  )
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean
}

export function Textarea({ hasError = false, rows = 4, className, ...props }: TextareaProps) {
  return (
    <textarea
      rows={rows}
      aria-invalid={hasError || undefined}
      className={cn(
        CONTROL_BASE,
        'min-h-[96px] py-3',
        hasError
          ? 'border-[var(--status-error)]'
          : 'border-[var(--border-control)] hover:border-[var(--border-control-hover)]',
        className,
      )}
      {...props}
    />
  )
}

export interface SelectOption {
  value: string
  label: string
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean
  options: SelectOption[]
  placeholder?: string
}

export function Select({
  hasError = false,
  options,
  placeholder,
  className,
  ...props
}: SelectProps) {
  return (
    <div className="relative">
      <select
        aria-invalid={hasError || undefined}
        className={cn(
          CONTROL_BASE,
          'min-h-[48px] appearance-none pr-10',
          hasError
            ? 'border-[var(--status-error)]'
            : 'border-[var(--border-control)] hover:border-[var(--border-control-hover)]',
          className,
        )}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
      />
    </div>
  )
}

interface FormFieldProps {
  label: string
  hint?: string
  error?: string
  optional?: boolean
  id?: string
  children: (fieldProps: {
    id: string
    'aria-describedby'?: string
    hasError: boolean
  }) => ReactNode
}

export function FormField({
  label,
  hint,
  error,
  optional = false,
  id: providedId,
  children,
}: FormFieldProps) {
  const generatedId = useId()
  const fieldId = providedId ?? generatedId
  const hintId = hint ? `${fieldId}-hint` : undefined
  const errorId = `${fieldId}-error`

  const describedBy = [hintId, error ? errorId : undefined].filter(Boolean).join(' ') || undefined

  return (
    <div className="flex flex-col gap-2">
      <FieldLabel htmlFor={fieldId} optional={optional}>
        {label}
      </FieldLabel>
      {hint && (
        <p id={hintId} className="text-[14px] leading-[20px] text-[var(--ink-muted)]">
          {hint}
        </p>
      )}
      {children({ id: fieldId, 'aria-describedby': describedBy, hasError: Boolean(error) })}
      <FieldError id={errorId} message={error} />
    </div>
  )
}
