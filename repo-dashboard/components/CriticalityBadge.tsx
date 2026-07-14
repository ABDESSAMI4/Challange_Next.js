import { Criticality } from "@/types";
const styles: Record<Criticality, string> = {
high: "bg-red-100 text-red-700 border border-red-300",
medium: "bg-amber-100 text-amber-700 border border-amber-300",
low: "bg-green-100 text-green-700 border border-green-300",
};
const labels: Record<Criticality, string> = {
high: "Critique",
medium: "Moyen",
low: "Faible",
};
export default function CriticalityBadge({ level }: { level: Criticality }) {
return (
<span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${styles[level]}`}>
{labels[level]}
</span>
);
}