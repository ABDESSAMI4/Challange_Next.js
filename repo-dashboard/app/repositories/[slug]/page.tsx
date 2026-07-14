import { notFound } from "next/navigation";
import { getRepositoryBySlug } from "@/data/repositories";
import { summarizeRepository, CRITICALITY_LABEL } from "@/lib/risk";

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
    <main style={{ padding: "2rem" }}>
      <h1>{repo.name}</h1>
      <p>{repo.description}</p>

      <h2>Vue synthétique</h2>
      <ul>
        <li>Fichiers : {summary.fileCount}</li>
        <li>Langages détectés : {summary.languages.length}</li>
        <li>Fichiers sensibles : {summary.sensitiveFileCount}</li>
        <li>Fichiers critiques : {summary.criticalFileCount}</li>
        <li>Risque global : {CRITICALITY_LABEL[summary.globalRisk]}</li>
      </ul>

      <h2>Fichiers</h2>
      <ul>
        {repo.files.map((file) => (
          <li key={file.id}>
            {file.path} — {file.language} — {CRITICALITY_LABEL[file.criticality]}
          </li>
        ))}
      </ul>
    </main>
  );
}