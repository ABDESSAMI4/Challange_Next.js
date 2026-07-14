"use client";

import { useMemo, useState } from "react";
import { Criticality, RepoFile } from "@/types";
import FileTable from "./FileTable";
import FilterBar from "./FilterBar";
import SearchBar from "./SearchBar";

export default function FileExplorer({ files }: { files: RepoFile[] }) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("all");
  const [criticality, setCriticality] = useState<Criticality | "all">("all");

  const languages = useMemo(
    () => Array.from(new Set(files.map((file) => file.language))).sort(),
    [files]
  );

  const filteredFiles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return files.filter((file) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        file.name.toLowerCase().includes(normalizedQuery) ||
        file.path.toLowerCase().includes(normalizedQuery);
      const matchesLanguage = language === "all" || file.language === language;
      const matchesCriticality =
        criticality === "all" || file.criticality === criticality;

      return matchesQuery && matchesLanguage && matchesCriticality;
    });
  }, [criticality, files, language, query]);

  const criticalCount = filteredFiles.filter(
    (file) => file.criticality === "critical" || file.criticality === "high"
  ).length;

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
        <SearchBar value={query} onChange={setQuery} />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => setCriticality("critical")}
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-100"
          >
            Afficher critiques
          </button>
          <FilterBar
            languages={languages}
            selectedLanguage={language}
            onLanguageChange={setLanguage}
            selectedCriticality={criticality}
            onCriticalityChange={setCriticality}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>{filteredFiles.length} fichier(s) trouve(s)</p>
        <p className="font-medium text-red-700">
          {criticalCount} fichier(s) a surveiller dans cette vue
        </p>
      </div>

      <FileTable files={filteredFiles} />
    </section>
  );
}
