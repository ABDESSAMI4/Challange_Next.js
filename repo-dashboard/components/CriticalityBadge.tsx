import { Criticality } from "@/types";

const styles: Record<Criticality, string> = {
  critical: "bg-red-100 text-red-700 border border-red-300",
  high: "bg-orange-100 text-orange-700 border border-orange-300",
  medium: "bg-amber-100 text-amber-700 border border-amber-300",
  low: "bg-emerald-100 text-emerald-700 border border-emerald-300",
};

const labels: Record<Criticality, string> = {
  critical: "Critique",
  high: "Elevee",
  medium: "Moderee",
  low: "Faible",
};

export default function CriticalityBadge({ level }: { level: Criticality }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${styles[level]}`}
    >
      {labels[level]}
    </span>
  );
}
