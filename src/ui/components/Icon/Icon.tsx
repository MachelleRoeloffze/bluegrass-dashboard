import clsx from "clsx";
import styles from "./Icon.module.scss";

export type IconProps = { name: string; size?: "small" | "medium" | "large"; color?: "default" | "primary" | "secondary" | "tertiary"; iconColor?: string; className?: string };

export default function Icon({ name, size = "medium", color = "default", iconColor, className }: IconProps) {
  return <span className={clsx(styles.icon, styles[size], styles[color], className)} aria-hidden="true"><i className={clsx(name, iconColor)} /></span>;
}
