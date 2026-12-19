"use client";

import { FormFieldProps } from "@/types/input";
import {
  useState,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import cx from "classnames";

export default function Input({
  label,
  id,
  name,
  type = "text",
  hint,
  error,
  invalid = false,
  options = [],
  placeholder,
  required = false,
  ...props
}: FormFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const fieldId = id || name;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const hasError = invalid || Boolean(error);
  const describedBy = error ? errorId : hint ? hintId : undefined;

  return (
    <div>
      <label
        htmlFor={fieldId}
        className="mb-2 block text-md font-semibold text-brand"
      >
        {label}
        {required && <span className="ml-1 text-danger">*</span>}
      </label>
      <div
        className={cx(
          "relative flex border bg-white transition focus-within:ring-1",
          type !== "textarea" && "h-11 items-center",
          hasError
            ? "border-danger focus-within:border-danger focus-within:ring-danger/20"
            : "border-line focus-within:border-brand focus-within:ring-brand/20",
        )}
      >
        {type === "select" ? (
          <>
            <select
              id={fieldId}
              name={name}
              defaultValue={props.value === undefined ? "" : undefined}
              {...(props as SelectHTMLAttributes<HTMLSelectElement>)}
              aria-invalid={hasError}
              aria-describedby={describedBy}
              className="h-full min-w-0 flex-1 cursor-pointer appearance-none bg-transparent px-3 pr-10 text-md text-brand-dark outline-none invalid:text-muted-placeholder"
            >
              <option value="" disabled>
                {placeholder}
              </option>
              {options.map((option) => {
                const label =
                  typeof option === "string" ? option : option.label;
                const value =
                  typeof option === "string" ? option : option.value;

                return (
                  <option key={value} value={value}>
                    {label}
                  </option>
                );
              })}
            </select>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand"
            >
              <path d="M5 8l5 5 5-5" />
            </svg>
          </>
        ) : type === "textarea" ? (
          <textarea
            id={fieldId}
            name={name}
            placeholder={placeholder}
            aria-invalid={hasError}
            aria-describedby={describedBy}
            className="min-h-36 w-full resize-y bg-transparent px-3 py-3 text-md text-brand-dark outline-none placeholder:text-muted-placeholder"
            {...(props as TextareaHTMLAttributes<HTMLTextAreaElement>)}
          />
        ) : (
          <input
            id={fieldId}
            name={name}
            type={type === "password" && showPassword ? "text" : type}
            placeholder={placeholder}
            aria-invalid={hasError}
            aria-describedby={describedBy}
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-md text-brand-dark outline-none placeholder:text-muted-placeholder"
            {...props}
          />
        )}
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="cursor-pointer px-3 text-md font-semibold tracking-wide text-brand hover:text-accent-dark"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-md text-danger">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="mt-2 text-md text-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
