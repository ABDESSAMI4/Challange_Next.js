import { Repository } from "@/types";
import { summarizeRepository } from "@/lib/risk";
import CriticalityBadge from "./CriticalityBadge";

export default function StatsSummary({ repo }: { repo: Repository }) {
  const summary = summarizeRepository(repo);
  const stats = [
    { label: "Fichiers", value: summary.fileCount },
    { label: "Langages", value: summary.languages.length },
    { label: "Fichiers sensibles", value: summary.sensitiveFileCount },
    { label: "Fichiers critiques", value: summary.criticalFileCount },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 md:grid-cols-5">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-lg border border-slate-200 bg-white p-4"
        >
          <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
          <p className="mt-1 text-xs text-slate-500">{stat.label}</p>
        </div>
      ))}
      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <CriticalityBadge level={summary.globalRisk} />
        <p className="mt-2 text-xs text-slate-500">Risque global</p>
      </div>
    </section>
  );
}
