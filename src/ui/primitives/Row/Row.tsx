import clsx from "clsx";
import styles from "./Row.module.scss";
import { mergeResponsiveVariables } from "../layout/responsive";
import { spacingValue } from "../layout/spacing";
import type { RowProps } from "./Row.types";

const alignments = { start: "flex-start", center: "center", end: "flex-end", stretch: "stretch" } as const;
const justifications = { start: "flex-start", center: "center", end: "flex-end", between: "space-between" } as const;

export function Row({ children, direction = "row", gap = "none", align = "stretch", justify = "start", wrap = "nowrap", className, style, ...props }: RowProps) {
  const variables = mergeResponsiveVariables([
    ["row-direction", direction],
    ["row-gap", gap],
    ["row-align", align],
    ["row-justify", justify],
    ["row-wrap", wrap],
  ]);

  for (const [name, value] of Object.entries(variables)) {
    if (name.startsWith("--row-gap") && typeof value === "string") variables[name as keyof typeof variables] = spacingValue(value as never) as never;
    if (name.startsWith("--row-align") && typeof value === "string") variables[name as keyof typeof variables] = alignments[value as keyof typeof alignments] as never;
    if (name.startsWith("--row-justify") && typeof value === "string") variables[name as keyof typeof variables] = justifications[value as keyof typeof justifications] as never;
  }

  return <div {...props} className={clsx(styles.row, className)} style={{ ...variables, ...style }}>{children}</div>;
}

export type { RowProps };
