import { Criticality, Repository, RepoFile, RepoSummary } from "@/types";

const CRITICALITY_WEIGHT: Record<Criticality, number> = {
  low: 1,
  medium: 2,
  high: 3,
  critical: 4,
};

export const CRITICALITY_LABEL: Record<Criticality, string> = {
  low: "Faible",
  medium: "Moderee",
  high: "Elevee",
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
}

export function getRiskLevel(repo: Repository): Criticality {
  return summarizeRepository(repo).globalRisk;
}

export function getLanguages(repo: Repository): string[] {
  return summarizeRepository(repo).languages.map((item) => item.language);
}

export function getSensitiveFiles(repo: Repository): RepoFile[] {
  return repo.files.filter((file) => file.sensitive);
}

export function computeGlobalRisk(files: RepoFile[]): Criticality {
  if (files.length === 0) return "low";

  const criticalCount = files.filter(
    (file) => file.criticality === "critical"
  ).length;
  const criticalRatio = criticalCount / files.length;
  const avgWeight =
    files.reduce((sum, file) => sum + CRITICALITY_WEIGHT[file.criticality], 0) /
    files.length;

  if (criticalCount > 0 && (criticalRatio >= 0.15 || avgWeight >= 2.6)) {
    return "critical";
  }
  if (avgWeight >= 2.2) return "high";
  if (avgWeight >= 1.5) return "medium";
  return "low";
}
