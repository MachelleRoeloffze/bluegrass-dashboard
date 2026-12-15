import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { Responsive } from "../layout/responsive";
import type { SpacingToken } from "../layout/spacing";

export type GridProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  children: ReactNode;
  columns?: Responsive<number>;
  gap?: Responsive<SpacingToken>;
};
