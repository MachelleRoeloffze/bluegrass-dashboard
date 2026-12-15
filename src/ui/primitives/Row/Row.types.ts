import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { Responsive } from "../layout/responsive";
import type { SpacingToken } from "../layout/spacing";

export type RowProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  children: ReactNode;
  direction?: Responsive<"row" | "column">;
  gap?: Responsive<SpacingToken>;
  align?: Responsive<"start" | "center" | "end" | "stretch">;
  justify?: Responsive<"start" | "center" | "end" | "between">;
  wrap?: Responsive<"nowrap" | "wrap">;
};
