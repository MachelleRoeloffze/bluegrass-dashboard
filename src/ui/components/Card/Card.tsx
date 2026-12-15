import clsx from "clsx";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import styles from "./Card.module.scss";

export type CardProps = Omit<ComponentPropsWithoutRef<"div">, "children"> & { children: ReactNode; interactive?: boolean };

export function Card({ children, interactive = false, className, ...props }: CardProps) {
  return <div {...props} className={clsx(styles.card, interactive && styles.interactive, className)}>{children}</div>;
}

export default Card;
