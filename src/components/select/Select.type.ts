import React from "react";

export type Option = {
  label: string;
  value: string | number;
  flag?: string; // Optional flag emoji for countries
};

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  error?: {
    message?: string;
  };
  disabled?: boolean;
  className?: string;
  labelClassName?: string;
  options?: Option[];
  showRequiredAsterik?: boolean;
  radius?: string;
}

export interface SearchableSelectProps {
  error?: {
    message?: string;
  };
  ariaLabel?: string;
  label?: string;
  labelClassName?: string;
  className?: string;
  placeholder?: string;
  leftIcon?: React.ReactNode;
  defaultValue?: string | number;
  defaultValues?: (string | number)[];
  onChange?: (values: Option[]) => void;
  options: Option[];
  showRequiredAsterik?: boolean;
  multi?: boolean;
  radius?: string;
  name?: string;
  readOnly?: boolean;
}
