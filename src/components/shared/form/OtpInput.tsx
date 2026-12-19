"use client";

import { REGEX_EXP } from "@/constant/constant";
import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";
import cx from "classnames";

type OtpInputProps = {
  label: string;
  name: string;
  length?: number;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
  error?: string;
};

const sanitize = (value: string) =>
  Array.from(value.toUpperCase())
    .filter((char) => REGEX_EXP.OTP_CHARS.test(char))
    .join("");

export default function OtpInput({
  label,
  name,
  length = 6,
  value = "",
  onChange,
  onBlur,
  invalid = false,
  error,
}: OtpInputProps) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const labelId = `${name}-label`;
  const errorId = `${name}-error`;
  const hasError = invalid || Boolean(error);

  const characters = Array.from({ length }, (_, index) => value[index] || "");

  const updateValue = (index: number, char: string) => {
    const next = [...characters];
    next[index] = char;
    onChange?.(next.join(""));
    if (char && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleChange = (index: number, inputValue: string) => {
    const cleaned = sanitize(inputValue);
    if (cleaned.length > 1) {
      const pasted = cleaned.slice(0, length);
      onChange?.(pasted.padEnd(length, "").slice(0, length));
      inputs.current[Math.min(pasted.length, length - 1)]?.focus();
      return;
    }
    updateValue(index, cleaned.slice(-1));
  };

  const handleKeyDown = (
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !characters[index] && index > 0) {
      event.preventDefault();
      const next = [...characters];
      next[index - 1] = "";
      onChange?.(next.join(""));
      inputs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowLeft" && index > 0) {
      inputs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowRight" && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = sanitize(event.clipboardData.getData("text")).slice(
      0,
      length,
    );
    if (!pasted) return;
    onChange?.(pasted);
    inputs.current[Math.min(pasted.length, length - 1)]?.focus();
  };

  return (
    <div>
      <p id={labelId} className="mb-2 block text-md font-semibold text-brand">
        {label}
      </p>
      <div
        role="group"
        aria-labelledby={labelId}
        aria-describedby={error ? errorId : undefined}
        className="flex items-center gap-3"
      >
        {characters.map((character, index) => (
          <input
            key={index}
            ref={(element) => {
              inputs.current[index] = element;
            }}
            type="text"
            inputMode="text"
            autoCapitalize="characters"
            spellCheck={false}
            maxLength={length}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            aria-label={`Character ${index + 1} of ${length}`}
            aria-invalid={hasError}
            value={character}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            onBlur={onBlur}
            onFocus={(event) => event.target.select()}
            required
            className={cx(
              "h-12 min-w-0 flex-1 border bg-white text-center text-xl uppercase text-brand-dark outline-none transition focus:ring-1",
              hasError
                ? "border-danger focus:border-danger focus:ring-danger/20"
                : "border-line focus:border-brand focus:ring-brand/20",
            )}
          />
        ))}
      </div>
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-md text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
