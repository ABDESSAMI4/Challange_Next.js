import { Repository } from "@/types";
import { getRiskLevel, getLanguages, getSensitiveFiles } from "@/lib/risk";
import CriticalityBadge from "./CriticalityBadge";
export default function StatsSummary({ repo }: { repo: Repository }) {
const risk = getRiskLevel(repo);
const languages = getLanguages(repo);
const sensitive = getSensitiveFiles(repo);
const stats = [
{ label: "Fichiers", value: repo.files.length },
{ label: "Langages", value: languages.length },
{ label: "Fichiers sensibles", value: sensitive.length },
];
return (
<div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
{stats.map(s => (
<div key={s.label} className="border border-slate-200 rounded-lg p-4 bg-white">
<p className="text-2xl font-bold text-slate-800">{s.value}</p>
<p className="text-xs text-slate-500">{s.label}</p>
</div>
))}
<div className="border border-slate-200 rounded-lg p-4 bg-white">
<div className="mb-1"><CriticalityBadge level={risk} /></div>
<p className="text-xs text-slate-500">Risque global</p>
</div>
</div>
);
}