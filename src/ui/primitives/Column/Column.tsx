import clsx from "clsx";
import styles from "./Column.module.scss";
import type { ColumnProps } from "./Column.types";

export function Column({ children, width = "auto", className, ...props }: ColumnProps) {
  return <div {...props} className={clsx(styles.column, width === "full" && styles.full, className)}>{children}</div>;
}

export type { ColumnProps };
