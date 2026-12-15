import clsx from "clsx";
import styles from "./Block.module.scss";
import type { BlockProps } from "./Block.types";

export function Block({ children, width = "contained", background = "default", className, ...props }: BlockProps) {
  return (
    <section {...props} className={clsx(styles.block, styles[background], width === "contained" && styles.contained, className)}>
      {children}
    </section>
  );
}

export type { BlockProps };
