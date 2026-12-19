import cx from "classnames";
import { ArrowIcon } from "@/components/shared/ui/Icons";

type Direction = "left" | "right";
type Tone = "dark" | "light";
type Size = "md" | "lg";

type ArrowButtonProps = {
  direction?: Direction;
  tone?: Tone;
  size?: Size;
  onClick?: () => void;
  ariaLabel?: string;
};

const toneClasses: Record<Tone, string> = {
  dark: "border-brand-dark text-brand-dark hover:border-brand-dark hover:bg-brand-dark hover:text-white",
  light:
    "border-white text-white hover:border-accent hover:bg-accent hover:text-brand-deep",
};

const sizeClasses: Record<Size, string> = {
  md: "h-10 w-10",
  lg: "h-11 w-11",
};

export default function ArrowButton({
  direction = "right",
  tone = "dark",
  size = "md",
  onClick,
  ariaLabel,
}: ArrowButtonProps) {
  const classes = cx(
    "flex shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
    toneClasses[tone],
    sizeClasses[size],
  );

  const icon = (
    <ArrowIcon
      className={cx("h-5 w-5 text-current", {
        "rotate-180": direction === "left",
      })}
    />
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className={cx(
          classes,
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        )}
      >
        {icon}
      </button>
    );
  }

  return (
    <span aria-hidden="true" className={classes}>
      {icon}
    </span>
  );
}
