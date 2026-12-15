import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ColumnProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  children: ReactNode;
  width?: "full" | "auto";
};
