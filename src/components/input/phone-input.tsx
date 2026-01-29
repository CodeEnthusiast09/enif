"use client";

import { forwardRef, useState, useId } from "react";
import clsx from "clsx";

interface PhoneInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label?: string;
  error?: { message?: string };
  labelClassName?: string;
  showRequiredAsterik?: boolean;
  onChange?: (value: string) => void;
  value?: string;
}

// Popular country codes
const countryCodes = [
  { flag: "🇺🇸", country: "US" },
  { flag: "🇬🇧", country: "UK" },
  { flag: "🇳🇬", country: "NG" },
  { flag: "🇮🇳", country: "IN" },
  { flag: "🇨🇳", country: "CN" },
  { flag: "🇯🇵", country: "JP" },
  { flag: "🇩🇪", country: "DE" },
  { flag: "🇫🇷", country: "FR" },
  { flag: "🇮🇹", country: "IT" },
  { flag: "🇦🇺", country: "AU" },
  { flag: "🇦🇪", country: "AE" },
  { flag: "🇿🇦", country: "ZA" },
];

export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  (
    {
      error,
      label,
      className,
      labelClassName,
      placeholder = "Enter Phone Number",
      showRequiredAsterik = false,
      onChange,
      value,
      ...rest
    },
    ref,
  ) => {
    const id = useId();
    const [phoneNumber, setPhoneNumber] = useState("");

    const handleCodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
      const newCode = e.target.value;
      if (onChange) {
        onChange(`${newCode}${phoneNumber}`);
      }
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newPhone = e.target.value;
      setPhoneNumber(newPhone);
      if (onChange) {
        onChange(`${newPhone}`);
      }
    };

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

        <div className="relative mt-2 flex gap-2">
          {/* Country Code Selector */}
          <div className="relative w-24">
            <select
              onChange={handleCodeChange}
              className="outline-0 text-secondary-300 h-14 w-full text-2xl text-center py-2 pl-3 pr-8 rounded-xl border border-slate-300 focus:outline-1 focus:outline-primary-100 focus:border-primary-100 transition-colors appearance-none cursor-pointer"
            >
              {countryCodes.map((country) => (
                <option key={country.flag} value={country.flag}>
                  {country.flag}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
              <svg
                className="h-4 w-4 text-secondary-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>

          {/* Phone Number Input */}
          <input
            id={id}
            type="tel"
            placeholder={placeholder}
            value={phoneNumber}
            onChange={handlePhoneChange}
            className={clsx(
              "outline-0 placeholder-secondary-400 text-secondary-300 flex-1 h-14 text-base py-2 px-4 rounded-xl focus:outline-2 focus:outline-primary-100 border-1 border-slate-300 focus:border-primary-100 transition-colors",
              className,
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

PhoneInput.displayName = "PhoneInput";
