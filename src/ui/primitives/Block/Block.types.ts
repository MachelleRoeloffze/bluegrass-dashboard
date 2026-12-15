import type { ComponentPropsWithoutRef, ReactNode } from "react";

export type BlockProps = Omit<ComponentPropsWithoutRef<"section">, "children"> & {
  children: ReactNode;
  width?: "full" | "contained";
  background?: "default" | "white" | "primary";
};
