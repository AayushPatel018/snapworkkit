import React from "react";
import Link from "next/link";

export interface BreadcrumbCrumb {
  label: string;
  href?: string;
}

export interface ToolBreadcrumbProps {
  items?: BreadcrumbCrumb[];
}

export default function ToolBreadcrumb({ items = [] }: ToolBreadcrumbProps) {
  const safeItems = Array.isArray(items) ? items : [];
  if (safeItems.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-3">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-500">
        {safeItems.map((crumb, idx) => {
          const isLast = idx === safeItems.length - 1;
          return (
            <li key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {crumb.href && !isLast ? (
                <Link href={crumb.href} className="hover:text-blue-600 transition">
                  {crumb.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    isLast ? "text-slate-800 font-bold" : "text-slate-500"
                  }
                >
                  {crumb.label}
                </span>
              )}
              {!isLast && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}