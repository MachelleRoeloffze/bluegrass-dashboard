import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type ContainerProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & {
  children: ReactNode;
  width?: "full" | "contained";
};
