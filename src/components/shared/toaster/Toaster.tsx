"use client";

import cx from "classnames";
import { create } from "zustand";
import type { ReactNode } from "react";

import { ToastType } from "@/constant/constant";

const inlineStyles: Record<ToastType, string> = {
  [ToastType.SUCCESS]: "border-success bg-success-light text-success-dark",
  [ToastType.ERROR]: "border-danger bg-danger-light text-danger-dark",
  [ToastType.WARNING]: "border-warning bg-warning-light text-warning-dark",
};

type InlineAlertProps = {
  type: ToastType;
  msg: string;
};

export function InlineAlert({ type, msg }: InlineAlertProps) {
  return (
    <div
      role={type === ToastType.ERROR ? "alert" : "status"}
      className={cx(
        "mb-6 border px-3 py-3 text-md font-medium",
        inlineStyles[type],
      )}
    >
      {msg}
    </div>
  );
}

type ToastItem = {
  id: number;
  type: ToastType;
  title: string;
  message: string;
};

type ToastState = {
  toasts: ToastItem[];
  show: (type: ToastType, message: string, title?: string) => void;
  dismiss: (id: number) => void;
};

const TOAST_DURATION = 4000;

const DEFAULT_TITLE: Record<ToastType, string> = {
  [ToastType.SUCCESS]: "Done",
  [ToastType.ERROR]: "Error",
  [ToastType.WARNING]: "Warning",
};

let nextId = 0;

const useToastStore = create<ToastState>()((set, get) => ({
  toasts: [],
  show: (type, message, title) => {
    const id = ++nextId;
    set((state) => ({
      toasts: [
        ...state.toasts,
        { id, type, message, title: title || DEFAULT_TITLE[type] },
      ],
    }));
    setTimeout(() => get().dismiss(id), TOAST_DURATION);
  },
  dismiss: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

export const toast = {
  success: (message: string, title?: string) =>
    useToastStore.getState().show(ToastType.SUCCESS, message, title),
  error: (message: string, title?: string) =>
    useToastStore.getState().show(ToastType.ERROR, message, title),
  warning: (message: string, title?: string) =>
    useToastStore.getState().show(ToastType.WARNING, message, title),
};

function ToastIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

const toneStyles: Record<
  ToastType,
  { border: string; badge: string; icon: ReactNode }
> = {
  [ToastType.SUCCESS]: {
    border: "border-l-success",
    badge: "bg-success",
    icon: (
      <ToastIcon>
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </ToastIcon>
    ),
  },
  [ToastType.ERROR]: {
    border: "border-l-danger",
    badge: "bg-danger",
    icon: (
      <ToastIcon>
        <path d="M7 7l10 10M17 7L7 17" />
      </ToastIcon>
    ),
  },
  [ToastType.WARNING]: {
    border: "border-l-warning",
    badge: "bg-warning",
    icon: (
      <ToastIcon>
        <path d="M12 6v8M12 18h.01" />
      </ToastIcon>
    ),
  },
};

export function Toaster() {
  const toasts = useToastStore((state) => state.toasts);
  const dismiss = useToastStore((state) => state.dismiss);

  return (
    <div
      className="pointer-events-none fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-md flex-col gap-3"
      aria-live="polite"
    >
      {toasts.map((item) => {
        const tone = toneStyles[item.type];

        return (
          <div
            key={item.id}
            role={item.type === ToastType.ERROR ? "alert" : "status"}
            className={cx(
              "pointer-events-auto flex items-start gap-4 overflow-hidden rounded-lg border border-l-4 border-line bg-white py-5 pl-5 pr-4 shadow-[0_8px_30px_rgba(0,0,0,0.12)]",
              tone.border,
            )}
          >
            <span
              className={cx(
                "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full text-white",
                tone.badge,
              )}
            >
              {tone.icon}
            </span>

            <div className="flex-1">
              <p className="text-lg font-semibold leading-tight text-brand-dark">
                {item.title}
              </p>
              <p className="mt-1.5 text-sm text-muted">{item.message}</p>
            </div>

            <button
              type="button"
              aria-label="Close"
              onClick={() => dismiss(item.id)}
              className="cursor-pointer text-xl leading-none text-brand-dark opacity-70 transition-opacity hover:opacity-100"
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}
