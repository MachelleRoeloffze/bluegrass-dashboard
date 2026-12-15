import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

export type TextStyle = "h1" | "h2" | "h3" | "h4" | "body" | "body-small";

export type TextProps<T extends ElementType = "p"> = Omit<ComponentPropsWithoutRef<T>, "as" | "children"> & {
  as?: T;
  styledAs?: TextStyle;
  children: ReactNode;
};
