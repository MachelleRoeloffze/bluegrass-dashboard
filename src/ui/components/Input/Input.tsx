"use client";

import type { ChangeEvent, InputHTMLAttributes } from "react";
import clsx from "clsx";
import styles from "./Input.module.scss";

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> & { value: string; onChange: (event: ChangeEvent<HTMLInputElement>) => void; error?: string };

export default function Input({ value, onChange, error, id, name, placeholder, className, ...props }: InputProps) {
  const inputId = id ?? `input-${name || placeholder?.replace(/\s+/g, "-").toLowerCase() || "field"}`;
  const errorId = `${inputId}-error`;
  return <div className={styles.wrapper}><input {...props} id={inputId} name={name} value={value} onChange={onChange} placeholder={placeholder} className={clsx(styles.input, error && styles.error, className)} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} />{error && <span id={errorId} className={styles.message} role="alert">{error}</span>}</div>;
}
