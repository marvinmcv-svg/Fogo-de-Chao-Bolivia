"use client";

import * as React from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-gold/70 mb-2">
          {eyebrow}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-cream tracking-wide">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-sm text-cream/50">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export function EmptyState({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description?: string;
}) {
  return (
    <div className="p-12 text-center text-cream/40 text-sm">
      <Icon className="size-10 mx-auto mb-3 opacity-50" />
      <div className="text-cream/60 font-medium">{title}</div>
      {description && <div className="mt-1 text-cream/40">{description}</div>}
    </div>
  );
}
