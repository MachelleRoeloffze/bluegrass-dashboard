import type { CSSProperties } from "react";

export const BREAKPOINTS = ["xs", "xm", "md", "tablet", "desktop", "xl"] as const;
export type Breakpoint = (typeof BREAKPOINTS)[number];
export type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

export const isResponsiveValue = <T>(value: Responsive<T>): value is Partial<Record<Breakpoint, T>> =>
  typeof value === "object" && value !== null;

export const responsiveVariable = <T>(name: string, value: Responsive<T>): CSSProperties => {
  if (!isResponsiveValue(value)) return { [`--${name}`]: value } as CSSProperties;

  return Object.fromEntries(
    Object.entries(value).map(([breakpoint, breakpointValue]) => [`--${name}-${breakpoint}`, breakpointValue])
  ) as CSSProperties;
};

export const mergeResponsiveVariables = (
  entries: Array<[name: string, value: Responsive<unknown> | undefined]>
): CSSProperties => Object.assign({}, ...entries.flatMap(([name, value]) => (value === undefined ? [] : [responsiveVariable(name, value)])));
