"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Tab = { label: string; value: string };

export function ModeTabs({
  items = [
    { label: "Standalone", value: "standalone" },
    { label: "Company", value: "company" },
    { label: "Tenant", value: "tenant" },
  ],
  children,
}: {
  items?: Tab[];
  children: React.ReactNode;
}) {
  const [active, setActive] = React.useState(items[0]?.value ?? "standalone");
  // Children are expected as <ModePanel mode="...">...</ModePanel>
  const panels = React.Children.toArray(children).filter(React.isValidElement) as React.ReactElement<{
    "data-mode"?: string;
    mode?: string;
    children?: React.ReactNode;
  }>[];

  return (
    <div className="my-6 rounded-xl border border-border bg-surface">
      <div className="flex flex-wrap gap-1 border-b border-border px-3 pt-3" role="tablist" aria-label="Application mode">
        {items.map((item) => (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active === item.value}
            aria-controls={`mode-panel-${item.value}`}
            id={`mode-tab-${item.value}`}
            onClick={() => setActive(item.value)}
            className={cn(
              "rounded-t-md px-4 py-2 text-sm font-medium transition-colors",
              active === item.value
                ? "bg-muted text-foreground border border-b-0 border-border -mb-px"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="p-4 sm:p-5">
        {panels.map((panel) => {
          const value = panel.props["data-mode"] ?? panel.props.mode ?? "";
          const isActive = value === active;
          return (
            <div
              key={value}
              role="tabpanel"
              id={`mode-panel-${value}`}
              aria-labelledby={`mode-tab-${value}`}
              hidden={!isActive}
              className={cn(!isActive && "hidden")}
            >
              {panel.props.children}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ModePanel({
  mode,
  children,
}: {
  mode: "standalone" | "company" | "tenant";
  children: React.ReactNode;
}) {
  return <div data-mode={mode}>{children}</div>;
}
