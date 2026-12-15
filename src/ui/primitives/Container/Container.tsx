import clsx from "clsx";
import styles from "./Container.module.scss";
import type { ContainerProps } from "./Container.types";

export function Container({ children, width = "contained", className, ...props }: ContainerProps) {
  return (
    <div {...props} className={clsx(styles.container, width === "contained" && styles.contained, className)}>
      {children}
    </div>
  );
}

export type { ContainerProps };
