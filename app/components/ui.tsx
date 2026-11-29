"use client";

import React from "react";
import Link from "next/link";

export type AlertTone = "info" | "success" | "warning" | "error";

export interface AlertBoxProps {
  tone: AlertTone;
  title?: string;
  message: string;
  className?: string;
}

const TONE_STYLES: Record<AlertTone, string> = {
  info: "bg-sky-50 text-sky-900 border-sky-200",
  success: "bg-emerald-50 text-emerald-900 border-emerald-200",
  warning: "bg-amber-50 text-amber-950 border-amber-200",
  error: "bg-rose-50 text-rose-900 border-rose-200",
};

export function AlertBox({ tone, title, message, className = "" }: AlertBoxProps) {
  const isError = tone === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className={`rounded-xl border px-4 py-3 text-sm ${TONE_STYLES[tone]} ${className}`}
    >
      {title && <p className="font-bold mb-0.5">{title}</p>}
      <p className="leading-relaxed">{message}</p>
    </div>
  );
}

export interface SurfaceCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SurfaceCard({ children, className = "" }: SurfaceCardProps) {
  return (
    <section
      className={`rounded-2xl border border-slate-200/90 bg-white text-slate-900 shadow-2xs ${className}`}
    >
      {children}
    </section>
  );
}

export type ButtonVariant = "primary" | "secondary" | "ghost";

export interface ActionButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-500 shadow-2xs",
  secondary:
    "bg-white text-slate-800 border border-slate-300 hover:bg-slate-50 disabled:opacity-50",
  ghost: "bg-transparent text-slate-700 hover:bg-slate-100 disabled:opacity-50",
};

export function ActionButton({
  variant = "primary",
  type = "button",
  className = "",
  children,
  ...rest
}: ActionButtonProps) {
  return (
    <button
      type={type}
      {...rest}
      className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 transition motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed cursor-pointer ${VARIANT_STYLES[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

export interface PrivacyBadgeProps {
  label?: string;
}

export function PrivacyBadge({
  label = "100% Local Browser Processing • No File Uploads",
}: PrivacyBadgeProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
      <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export interface ToastNoticeProps {
  message: string | null;
  onDismiss: () => void;
}

export function ToastNotice({ message, onDismiss }: ToastNoticeProps) {
  if (!message) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100vw-2rem)] max-w-md px-2 sm:px-0">
      <div
        role="status"
        aria-live="polite"
        className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-lg"
      >
        <span>{message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="min-h-[36px] min-w-[36px] rounded-lg px-2 text-slate-300 hover:bg-slate-800 hover:text-white transition cursor-pointer"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export interface NavTextLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function NavTextLink({ href, children, className = "" }: NavTextLinkProps) {
  return (
    <Link
      href={href}
      className={`text-sm font-semibold text-blue-600 hover:text-blue-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${className}`}
    >
      {children}
    </Link>
  );
}