import { Criticality, Repository, RepoFile, RepoSummary } from "@/types";

const CRITICALITY_WEIGHT: Record<Criticality, number> = {
  low: 1,
  medium: 2,
  high: 3,
  critical: 4,
};

export const CRITICALITY_LABEL: Record<Criticality, string> = {
  low: "Faible",
  medium: "Modérée",
  high: "Élevée",
  critical: "Critique",
};
export function summarizeRepository(repo: Repository): RepoSummary {
  const languageMap = new Map<string, number>();
  let sensitiveFileCount = 0;
  let criticalFileCount = 0;

  for (const file of repo.files) {
    languageMap.set(file.language, (languageMap.get(file.language) ?? 0) + 1);
    if (file.sensitive) sensitiveFileCount += 1;
    if (file.criticality === "critical") criticalFileCount += 1;
  }

  const languages = Array.from(languageMap.entries())
    .map(([language, count]) => ({ language, count }))
    .sort((a, b) => b.count - a.count);

  return {
    fileCount: repo.files.length,
    languages,
    sensitiveFileCount,
    criticalFileCount,
    globalRisk: computeGlobalRisk(repo.files),
  };
};

export function computeGlobalRisk(files: RepoFile[]): Criticality {
  if (files.length === 0) return "low";

  const hasCritical = files.some((f) => f.criticality === "critical");
  const criticalRatio =
    files.filter((f) => f.criticality === "critical").length / files.length;

  const avgWeight =
    files.reduce((sum, f) => sum + CRITICALITY_WEIGHT[f.criticality], 0) /
    files.length;

  if (hasCritical && (criticalRatio >= 0.15 || avgWeight >= 2.6)) {
    return "critical";
  }
  if (avgWeight >= 2.2) return "high";
  if (avgWeight >= 1.5) return "medium";
  return "low";
}