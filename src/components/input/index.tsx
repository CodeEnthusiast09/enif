"use client";

import { forwardRef, useId } from "react";
import { InputProps } from "./types";
import clsx from "clsx";

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      error,
      label,
      className,
      labelClassName,
      type = "text",
      readOnly = false,
      placeholder,
      defaultValue,
      value,
      onChange,
      radius = "rounded-xl",
      leftIcon,
      showRequiredAsterik = false,
      ...rest
    },
    ref,
  ) => {
    const id = useId();

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (onChange) {
        onChange(e);
      }
    };

    const isControlled = value !== undefined;

    return (
      <div className="py-3">
        {label && (
          <label
            htmlFor={id}
            className={clsx(
              "flex items-center text-base font-medium gap-1",
              labelClassName ? labelClassName : "text-secondary-300",
            )}
          >
            {label}
            {showRequiredAsterik && <span className="text-red-500">*</span>}
          </label>
        )}

        <div className={clsx("relative mt-2", radius)}>
          {leftIcon && (
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <span className="text-secondary-400 sm:text-sm">{leftIcon}</span>
            </div>
          )}
          <input
            aria-invalid={error ? "true" : "false"}
            type={type}
            id={id}
            readOnly={readOnly}
            placeholder={placeholder}
            {...(isControlled
              ? { value: value }
              : { defaultValue: defaultValue })}
            onChange={handleChange}
            className={clsx(
              "outline-0 placeholder-secondary-400 text-secondary-300 block w-full h-14 text-base py-2 px-4 focus:outline-1 focus:outline-primary-100 border border-slate-300 focus:border-primary-100 transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none",
              className,
              leftIcon ? "pl-10" : "px-4",
              radius,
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

Input.displayName = "Input";
