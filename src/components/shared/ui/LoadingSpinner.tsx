import cx from "classnames";
import { LoaderProps } from "@/types/types";

export default function LoadingSpinner({ size = 24, className }: LoaderProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cx(
        "inline-block animate-spin rounded-full border-3 border-current border-t-transparent",
        className,
      )}
      style={{ width: size, height: size }}
    />
  );
}
