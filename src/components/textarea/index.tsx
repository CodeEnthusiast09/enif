"use client";

import { forwardRef, useId } from "react";
import { TextAreaProps } from "./type";
import clsx from "clsx";

export const Textarea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      error,
      ariaLabel,
      label,
      className,
      labelClassName,
      readOnly = false,
      placeholder,
      leftIcon,
      defaultValue,
      value,
      onChange,
      showRequiredAsterik = false,
      rows = 4,
      ...rest
    },
    ref,
  ) => {
    const id = useId();

    const isControlled = value !== undefined;

    return (
      <div className="py-3">
        {label && (
          <label
            htmlFor={id}
            className={clsx(
              "block text-base font-medium",
              labelClassName ? labelClassName : "text-secondary-300",
            )}
          >
            {label}{" "}
            {showRequiredAsterik && <span className="text-red-500">*</span>}
          </label>
        )}

        <div className="relative mt-2 rounded-xl">
          {leftIcon && (
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 pt-3">
              <span className="text-secondary-400 sm:text-sm">{leftIcon}</span>
            </div>
          )}

          <textarea
            aria-invalid={error ? "true" : "false"}
            aria-label={ariaLabel}
            id={id}
            readOnly={readOnly}
            placeholder={placeholder}
            rows={rows}
            {...(isControlled
              ? { value: value }
              : { defaultValue: defaultValue })}
            onChange={onChange}
            className={clsx(
              "outline-0 placeholder-secondary-400 text-secondary-300 block w-full text-base rounded-xl p-4 focus:outline-1 focus:outline-primary-100 border-1 border-slate-300 focus:border-primary-100 transition-colors resize-none",
              className,
              leftIcon ? "pl-10" : "",
            )}
            ref={ref}
            {...rest}
          />
        </div>
        {error && <p className="text-red-500 text-xs mt-1">{error?.message}</p>}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
