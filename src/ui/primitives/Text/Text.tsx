import clsx from "clsx";
import styles from "./Text.module.scss";
import type { TextProps, TextStyle } from "./Text.types";

export function Text<T extends React.ElementType = "p">({ children, as, styledAs = "body", className, ...props }: TextProps<T>) {
  const Component = (as ?? (styledAs.startsWith("h") ? styledAs : "p")) as React.ElementType;
  return <Component {...props} className={clsx(styles.text, styles[styledAs as TextStyle], className)}>{children}</Component>;
}

export type { TextProps, TextStyle };
