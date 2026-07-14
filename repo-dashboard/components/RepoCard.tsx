import Link from "next/link";
import { Repository } from "@/types";
import { summarizeRepository } from "@/lib/risk";
import CriticalityBadge from "./CriticalityBadge";

export default function RepoCard({ repo }: { repo: Repository }) {
  const summary = summarizeRepository(repo);

  return (
    <Link
      href={`/repositories/${repo.slug}`}
      className="block rounded-lg border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-slate-900">
            {repo.name}
          </h2>
          <p className="mt-1 text-xs uppercase text-slate-400">
            {repo.owner} - {repo.visibility}
          </p>
        </div>
        <CriticalityBadge level={summary.globalRisk} />
      </div>

      <p className="mt-3 line-clamp-2 text-sm text-slate-600">
        {repo.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {summary.languages.slice(0, 4).map(({ language }) => (
          <span
            key={language}
            className="rounded bg-slate-100 px-2 py-1 text-xs text-slate-600"
          >
            {language}
          </span>
        ))}
      </div>

      <p className="mt-4 text-xs text-slate-500">
        {summary.fileCount} fichiers - {summary.sensitiveFileCount} sensibles
      </p>
    </Link>
  );
}
