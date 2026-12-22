import { cn } from "@/lib/utils";
import { AlertTriangle, Info, Lightbulb, ShieldAlert } from "lucide-react";

type Kind = "note" | "warning" | "important" | "tip";

const styles: Record<Kind, { icon: React.ElementType; cls: string; label: string }> = {
  note: { icon: Info, cls: "border-primary/25 bg-primary/6 text-foreground", label: "Note" },
  tip: { icon: Lightbulb, cls: "border-success/25 bg-success/8 text-foreground", label: "Tip" },
  warning: { icon: AlertTriangle, cls: "border-warning/30 bg-warning/10 text-foreground", label: "Warning" },
  important: { icon: ShieldAlert, cls: "border-danger/30 bg-danger/8 text-foreground", label: "Important" },
};

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: Kind;
  title?: string;
  children: React.ReactNode;
}) {
  const s = styles[type];
  const Icon = s.icon;
  return (
    <div className={cn("my-6 rounded-xl border px-4 py-4 sm:px-5", s.cls)} role="note">
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0 text-current opacity-90" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{title ?? s.label}</p>
          <div className="mt-1 text-sm leading-7 [&_p]:m-0 [&_p+p]:mt-2 [&_a]:underline">{children}</div>
        </div>
      </div>
    </div>
  );
}
