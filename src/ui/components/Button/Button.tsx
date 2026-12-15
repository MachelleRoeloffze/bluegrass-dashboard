"use client";

import Link from "next/link";
import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.scss";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; iconLeft?: string; iconRight?: string; variant?: "primary" | "secondary" | "ghost"; loading?: boolean; href?: string };

function Content({ children, iconLeft, iconRight, loading }: Pick<ButtonProps, "children" | "iconLeft" | "iconRight" | "loading">) {
  return <>{loading ? <i className={clsx("icon", "icon-spinner", styles.spinner)} aria-hidden="true" /> : iconLeft && <i className={clsx("icon", iconLeft)} aria-hidden="true" />}<span>{children}</span>{!loading && iconRight && <i className={clsx("icon", iconRight)} aria-hidden="true" />}</>;
}

export function Button({ children, iconLeft, iconRight, variant = "primary", loading = false, className, href, disabled, ...props }: ButtonProps) {
  const classNames = clsx(styles.button, styles[variant], className);
  const content = <Content {...{ children, iconLeft, iconRight, loading }} />;
  if (href) return <Link href={href} className={classNames}>{content}</Link>;
  return <button {...props} className={classNames} disabled={disabled || loading}>{content}</button>;
}

export default Button;
