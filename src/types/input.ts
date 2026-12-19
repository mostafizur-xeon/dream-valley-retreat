import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

export type FieldType =
  | "text"
  | "email"
  | "tel"
  | "password"
  | "select"
  | "textarea";

export interface SelectOption {
  label: string;
  value: string;
}

type NativeFieldProps = Omit<
  InputHTMLAttributes<HTMLInputElement> &
    SelectHTMLAttributes<HTMLSelectElement> &
    TextareaHTMLAttributes<HTMLTextAreaElement>,
  "type"
>;

export type FormFieldProps = NativeFieldProps & {
  label: string;
  name: string;
  type?: FieldType;
  hint?: string;
  error?: string;
  invalid?: boolean;
  options?: (string | SelectOption)[];
  placeholder?: string;
  required?: boolean;
};
