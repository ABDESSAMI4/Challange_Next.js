import { repositories } from "@/data/repositories";
import RepoCard from "@/components/RepoCard";

export default function HomePage() {
  const totalFiles = repositories.reduce(
    (total, repo) => total + repo.files.length,
    0
  );
  const sensitiveFiles = repositories.reduce(
    (total, repo) => total + repo.files.filter((file) => file.sensitive).length,
    0
  );

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium uppercase text-indigo-600">
            RepoScan
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">
            Tableau de bord des repositories
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
            Vue front-end basee sur des donnees simulees pour identifier les
            repositories, leurs fichiers, leurs langages et les zones de risque.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
            <p className="text-xl font-bold text-slate-900">
              {repositories.length}
            </p>
            <p className="text-xs text-slate-500">Repos</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
            <p className="text-xl font-bold text-slate-900">{totalFiles}</p>
            <p className="text-xs text-slate-500">Fichiers</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
            <p className="text-xl font-bold text-slate-900">
              {sensitiveFiles}
            </p>
            <p className="text-xs text-slate-500">Sensibles</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {repositories.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </section>
    </main>
  );
}
