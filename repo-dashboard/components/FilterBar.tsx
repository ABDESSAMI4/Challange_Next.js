import { Criticality } from "@/types";

interface Props {
  languages: string[];
  selectedLanguage: string;
  onLanguageChange: (v: string) => void;
  selectedCriticality: Criticality | "all";
  onCriticalityChange: (v: Criticality | "all") => void;
}

export default function FilterBar({
  languages,
  selectedLanguage,
  onLanguageChange,
  selectedCriticality,
  onCriticalityChange,
}: Props) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <select
        value={selectedLanguage}
        onChange={(event) => onLanguageChange(event.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      >
        <option value="all">Tous les langages</option>
        {languages.map((language) => (
          <option key={language} value={language}>
            {language}
          </option>
        ))}
      </select>
      <select
        value={selectedCriticality}
        onChange={(event) =>
          onCriticalityChange(event.target.value as Criticality | "all")
        }
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      >
        <option value="all">Toutes criticites</option>
        <option value="critical">Critique</option>
        <option value="high">Elevee</option>
        <option value="medium">Moderee</option>
        <option value="low">Faible</option>
      </select>
    </div>
  );
}
