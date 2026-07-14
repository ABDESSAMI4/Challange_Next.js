import Link from "next/link";
import { notFound } from "next/navigation";
import { getRepositoryBySlug, repositories } from "@/data/repositories";
import { CRITICALITY_LABEL, summarizeRepository } from "@/lib/risk";
import CriticalityBadge from "@/components/CriticalityBadge";
import FileExplorer from "@/components/FileExplorer";
import StatsSummary from "@/components/StatsSummary";

export function generateStaticParams() {
  return repositories.map((repo) => ({ slug: repo.slug }));
}

export default async function RepositoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const repo = getRepositoryBySlug(slug);

  if (!repo) {
    notFound();
  }

  const summary = summarizeRepository(repo);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
      >
        Retour aux repositories
      </Link>

      <section className="mt-6 rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold text-slate-950">{repo.name}</h1>
              <CriticalityBadge level={summary.globalRisk} />
            </div>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
              {repo.description}
            </p>
          </div>
          <div className="text-sm text-slate-500 md:text-right">
            <p>Owner : {repo.owner}</p>
            <p>Branche : {repo.defaultBranch}</p>
            <p>Mis a jour : {repo.updatedAt}</p>
          </div>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">
          Vue synthetique
        </h2>
        <StatsSummary repo={repo} />
        <div className="mt-4 rounded-lg border border-slate-200 bg-white p-4">
          <h3 className="text-sm font-semibold text-slate-900">
            Langages detectes
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {summary.languages.map(({ language, count }) => (
              <span
                key={language}
                className="rounded bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
              >
                {language} ({count})
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-600">
            Niveau global de risque :{" "}
            <strong>{CRITICALITY_LABEL[summary.globalRisk]}</strong>
          </p>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-lg font-semibold text-slate-900">
          Fichiers du repository
        </h2>
        <FileExplorer files={repo.files} />
      </section>
    </main>
  );
}
