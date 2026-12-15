import clsx from "clsx";
import styles from "./Grid.module.scss";
import { mergeResponsiveVariables } from "../layout/responsive";
import { spacingValue } from "../layout/spacing";
import type { GridProps } from "./Grid.types";

export function Grid({ children, columns = 1, gap = "none", className, style, ...props }: GridProps) {
  const variables = mergeResponsiveVariables([
    ["grid-columns", columns],
    ["grid-gap", gap],
  ]);

  Object.entries(variables).forEach(([name, value]) => {
    if (name.startsWith("--grid-gap") && typeof value === "string") {
      (variables as Record<string, string | number>)[name] = spacingValue(value as never);
    }
  });

  return <div {...props} className={clsx(styles.grid, className)} style={{ ...variables, ...style }}>{children}</div>;
}

export type { GridProps };
