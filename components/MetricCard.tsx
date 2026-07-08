import type { LucideIcon } from "lucide-react";

export function MetricCard({
  label,
  value,
  suffix,
  helper,
  icon: Icon
}: {
  label: string;
  value: string | number;
  suffix?: string;
  helper?: string;
  icon: LucideIcon;
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-500">{label}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
            {value}
            {suffix ? <span className="text-lg text-slate-500">{suffix}</span> : null}
          </p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
          <Icon className="h-5 w-5" />
        </div>
      </div>
      {helper ? <p className="mt-3 text-xs leading-5 text-slate-500">{helper}</p> : null}
    </div>
  );
}
