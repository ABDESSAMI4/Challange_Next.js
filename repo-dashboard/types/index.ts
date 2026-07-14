export type Criticality = "low" | "medium" | "high" | "critical";

export type FileKind =
  | "source"
  | "config"
  | "test"
  | "documentation"
  | "infrastructure"
  | "secret";

export type Visibility = "public" | "private" | "internal";

export interface RepoFile {
  id: string;
  name: string;
  path: string;
  language: string;
  type: FileKind;
  sizeKb: number;
  linesOfCode: number;
  criticality: Criticality;
  sensitive: boolean;
  lastModified: string;
}

export interface Repository {
  id: string;
  slug: string;
  name: string;
  description: string;
  owner: string;
  visibility: Visibility;
  defaultBranch: string;
  createdAt: string;
  updatedAt: string;
  stars: number;
  files: RepoFile[];
}

export interface RepoSummary {
  fileCount: number;
  languages: { language: string; count: number }[];
  sensitiveFileCount: number;
  criticalFileCount: number;
  globalRisk: Criticality;
}