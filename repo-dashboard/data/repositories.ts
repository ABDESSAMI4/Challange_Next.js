import { Repository } from "@/types";

export const repositories: Repository[] = [
  {
    id: "repo-1",
    slug: "payment-gateway-api",
    name: "payment-gateway-api",
    description:
      "Service de traitement des paiements : orchestration des transactions et integration PSP.",
    owner: "fintech-core",
    visibility: "private",
    defaultBranch: "main",
    createdAt: "2022-03-11",
    updatedAt: "2026-06-28",
    stars: 42,
    files: [
      { id: "f1", name: "stripe.client.ts", path: "src/providers/stripe.client.ts", language: "TypeScript", type: "source", sizeKb: 18.4, linesOfCode: 410, criticality: "critical", sensitive: true, lastModified: "2026-06-27" },
      { id: "f2", name: "credentials.env.example", path: "config/credentials.env.example", language: "Env", type: "secret", sizeKb: 1.2, linesOfCode: 14, criticality: "critical", sensitive: true, lastModified: "2026-05-02" },
      { id: "f3", name: "refund.service.ts", path: "src/services/refund.service.ts", language: "TypeScript", type: "source", sizeKb: 9.1, linesOfCode: 220, criticality: "high", sensitive: true, lastModified: "2026-06-20" },
      { id: "f4", name: "transaction.service.spec.ts", path: "src/services/__tests__/transaction.service.spec.ts", language: "TypeScript", type: "test", sizeKb: 6.3, linesOfCode: 160, criticality: "medium", sensitive: false, lastModified: "2026-06-15" },
      { id: "f5", name: "README.md", path: "README.md", language: "Markdown", type: "documentation", sizeKb: 3.4, linesOfCode: 90, criticality: "low", sensitive: false, lastModified: "2026-02-11" },
    ],
  },
  {
    id: "repo-2",
    slug: "customer-dashboard-web",
    name: "customer-dashboard-web",
    description:
      "Application front-end du portail client : factures, profil et notifications.",
    owner: "web-platform",
    visibility: "internal",
    defaultBranch: "main",
    createdAt: "2021-09-02",
    updatedAt: "2026-07-05",
    stars: 118,
    files: [
      { id: "f6", name: "InvoiceList.tsx", path: "src/components/invoices/InvoiceList.tsx", language: "TypeScript", type: "source", sizeKb: 5.6, linesOfCode: 140, criticality: "low", sensitive: false, lastModified: "2026-07-02" },
      { id: "f7", name: "auth.middleware.ts", path: "src/middleware/auth.middleware.ts", language: "TypeScript", type: "source", sizeKb: 4.2, linesOfCode: 96, criticality: "high", sensitive: true, lastModified: "2026-06-29" },
      { id: "f8", name: "theme.css", path: "src/styles/theme.css", language: "CSS", type: "source", sizeKb: 3.1, linesOfCode: 88, criticality: "low", sensitive: false, lastModified: "2026-05-14" },
      { id: "f9", name: "next.config.js", path: "next.config.js", language: "JavaScript", type: "config", sizeKb: 1.1, linesOfCode: 32, criticality: "medium", sensitive: false, lastModified: "2026-04-08" },
    ],
  },
  {
    id: "repo-3",
    slug: "infra-terraform-modules",
    name: "infra-terraform-modules",
    description:
      "Modules Terraform mutualises pour le provisioning des environnements cloud.",
    owner: "platform-ops",
    visibility: "internal",
    defaultBranch: "main",
    createdAt: "2020-11-19",
    updatedAt: "2026-06-30",
    stars: 67,
    files: [
      { id: "f10", name: "iam-policies.tf", path: "modules/iam/iam-policies.tf", language: "Terraform", type: "infrastructure", sizeKb: 8.9, linesOfCode: 230, criticality: "critical", sensitive: true, lastModified: "2026-06-29" },
      { id: "f11", name: "rds-production.tf", path: "modules/database/rds-production.tf", language: "Terraform", type: "infrastructure", sizeKb: 6.4, linesOfCode: 168, criticality: "critical", sensitive: true, lastModified: "2026-06-25" },
      { id: "f12", name: "vpc.tf", path: "modules/network/vpc.tf", language: "Terraform", type: "infrastructure", sizeKb: 5.2, linesOfCode: 140, criticality: "high", sensitive: false, lastModified: "2026-06-10" },
      { id: "f13", name: "variables.tf", path: "modules/network/variables.tf", language: "Terraform", type: "config", sizeKb: 1.8, linesOfCode: 48, criticality: "low", sensitive: false, lastModified: "2026-05-19" },
    ],
  },
  {
    id: "repo-4",
    slug: "data-pipeline-etl",
    name: "data-pipeline-etl",
    description:
      "Pipelines ETL Python pour l'agregation des donnees produit.",
    owner: "data-team",
    visibility: "private",
    defaultBranch: "develop",
    createdAt: "2023-01-24",
    updatedAt: "2026-06-15",
    stars: 29,
    files: [
      { id: "f14", name: "extract_users.py", path: "pipelines/extract/extract_users.py", language: "Python", type: "source", sizeKb: 4.8, linesOfCode: 132, criticality: "medium", sensitive: true, lastModified: "2026-06-14" },
      { id: "f15", name: "load_warehouse.py", path: "pipelines/load/load_warehouse.py", language: "Python", type: "source", sizeKb: 3.9, linesOfCode: 98, criticality: "high", sensitive: true, lastModified: "2026-06-11" },
      { id: "f16", name: "requirements.txt", path: "requirements.txt", language: "Text", type: "config", sizeKb: 0.6, linesOfCode: 26, criticality: "low", sensitive: false, lastModified: "2026-05-05" },
    ],
  },
];

export function getRepositoryBySlug(slug: string): Repository | undefined {
  return repositories.find((repo) => repo.slug === slug);
}
