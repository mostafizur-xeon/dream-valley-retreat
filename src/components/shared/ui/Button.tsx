"use client";

import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  pending?: boolean;
  disabled?: boolean;
};

export default function Button({
  children,
  pending = false,
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="mt-4 flex h-12 w-full items-center justify-center gap-3 cursor-pointer bg-accent text-md font-semibold uppercase tracking-[1.5px] text-brand-dark transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-80"
    >
      {children}
    </button>
  );
}
