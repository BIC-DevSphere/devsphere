import colorLogo from "../assets/brand/devsphere-logo-trimmed.png";
import whiteLogo from "../assets/brand/devsphere-white-trimmed.png";

export function DevSphereLogo({
  variant,
  width = 132,
  className = "",
}: {
  variant: "color" | "white";
  width?: number;
  className?: string;
}) {
  const w = Math.max(width, 132);
  return (
    <img
      src={variant === "white" ? whiteLogo : colorLogo}
      alt="DevSphere"
      width={w}
      style={{ width: w, minWidth: 132 }}
      className={`block h-auto shrink-0 select-none ${className}`}
      draggable={false}
    />
  );
}
