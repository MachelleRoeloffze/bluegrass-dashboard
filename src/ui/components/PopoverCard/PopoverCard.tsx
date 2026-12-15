"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import clsx from "clsx";
import styles from "./PopoverCard.module.scss";

export type PopoverPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";
export type PopoverVariant = "user" | "notifications";
export type PopoverCardProps = { children: ReactNode; triggerContent: ReactNode; position?: PopoverPosition; variant?: PopoverVariant; className?: string };

const positionClasses: Record<PopoverPosition, string> = {
  "top-left": clsx(styles.card, styles.topLeft, styles.left),
  "top-right": clsx(styles.card, styles.topRight, styles.right),
  "bottom-left": clsx(styles.card, styles.left),
  "bottom-right": clsx(styles.card, styles.right),
};

export default function PopoverCard({ children, triggerContent, position = "bottom-right", variant, className }: PopoverCardProps) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearCloseTimer = () => { if (timeoutRef.current) { clearTimeout(timeoutRef.current); timeoutRef.current = null; } };
  const openPopover = () => { clearCloseTimer(); setOpen(true); };
  const closePopover = () => { clearCloseTimer(); timeoutRef.current = setTimeout(() => setOpen(false), 150); };
  const togglePopover = () => { clearCloseTimer(); setOpen(current => !current); };
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); togglePopover(); }
    if (event.key === "Escape") { clearCloseTimer(); setOpen(false); }
  };
  useEffect(() => () => clearCloseTimer(), []);

  return <div className={clsx(styles.popover, className)} onMouseEnter={openPopover} onMouseLeave={closePopover} onFocus={openPopover} onBlur={closePopover}>
    <div className={styles.trigger} role="button" tabIndex={0} aria-haspopup="dialog" aria-expanded={open} onClick={togglePopover} onKeyDown={handleKeyDown}>{triggerContent}</div>
    {open && <div className={clsx(positionClasses[position], variant && styles[variant])} role="dialog">{children}</div>}
  </div>;
}
