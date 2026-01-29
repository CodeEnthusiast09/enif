import clsx from "clsx";
import { Option, SearchableSelectProps } from "./Select.type";
import SelectSearch from "react-dropdown-select";
import { useEffect, useMemo } from "react";

export const SearchableSelect = ({
  error,
  ariaLabel,
  label,
  labelClassName,
  className,
  placeholder,
  leftIcon,
  defaultValue,
  defaultValues,
  onChange,
  options,
  showRequiredAsterik = false,
  multi = false,
  radius = "rounded-xl",
  ...rest
}: SearchableSelectProps) => {
  const defaultOptions = useMemo(() => {
    if (multi && defaultValues) {
      return options?.filter(
        (option: Option) => defaultValues?.includes(option.value) || null,
      );
    } else if (defaultValue) {
      return (
        options?.filter((option: Option) => option.value === defaultValue) ||
        null
      );
    } else {
      return null;
    }
  }, [multi, options, defaultValues, defaultValue]);

  // call onChange with defaultOptions on component mount
  useEffect(() => {
    if (defaultOptions && defaultOptions.length > 0) {
      onChange?.(defaultOptions);
    }
  }, [defaultOptions, onChange]);

  return (
    <div className="py-3">
      {label && (
        <label
          htmlFor={label || ariaLabel}
          className={clsx(
            "block text-base font-medium",
            labelClassName ? labelClassName : "text-secondary-300",
          )}
        >
          {label}{" "}
          {showRequiredAsterik && <span className="text-red-500">*</span>}
        </label>
      )}

      <div className={clsx("relative mt-2", radius)}>
        {leftIcon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 z-10">
            <span className="text-secondary-400 text-sm">{leftIcon}</span>
          </div>
        )}

        <SelectSearch
          multi={multi}
          options={
            options?.map((option: Option) => ({
              label: option?.label,
              value: option?.value,
              flag: option?.flag, // for country flags
            })) || []
          }
          name={rest?.name || "select"}
          values={defaultOptions || []}
          onChange={(values: Option[]) => onChange?.(values)}
          placeholder={placeholder}
          searchable={true}
          className={clsx(
            "outline-1 outline-slate-300 placeholder-secondary-400 text-secondary-300 block w-full min-h-[56px] text-base border-1 border-slate-300 focus:border-primary-100 transition-colors",
            className,
            radius,
          )}
          style={{
            border: "2px solid transparent",
            borderRadius: radius === "rounded-xl" ? "0.75rem" : "0.375rem",
          }}
          contentRenderer={({ props, state }: any) => (
            <div className="flex items-center gap-2 px-4 py-2">
              {state.values && state.values.length > 0 ? (
                <>
                  {state.values[0].flag && (
                    <span className="text-xl">{state.values[0].flag}</span>
                  )}
                  <span className="text-secondary-300">
                    {state.values[0].label}
                  </span>
                </>
              ) : (
                <span className="text-secondary-400">
                  {placeholder || "Select"}
                </span>
              )}
            </div>
          )}
          itemRenderer={({ item, methods }: any) => (
            <div
              onClick={() => methods.addItem(item)}
              className="flex items-center gap-2 px-4 py-3 hover:bg-primary-100 hover:text-white cursor-pointer transition-colors"
            >
              {item.flag && <span className="text-xl">{item.flag}</span>}
              <span>{item.label}</span>
            </div>
          )}
          disabled={rest?.readOnly}
        />
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error?.message}</p>}
    </div>
  );
};
