import { Criticality } from "@/types";
interface Props {
languages: string[];
selectedLanguage: string;
onLanguageChange: (v: string) => void;
selectedCriticality: Criticality | "all";
onCriticalityChange: (v: Criticality | "all") => void;
}
export default function FilterBar({
languages, selectedLanguage, onLanguageChange,
selectedCriticality, onCriticalityChange,
}: Props) {
return (
<div className="flex flex-wrap gap-2">
<select
value={selectedLanguage}
onChange={e => onLanguageChange(e.target.value)}
className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
>
<option value="all">Tous les langages</option>
{languages.map(l => <option key={l} value={l}>{l}</option>)}
</select>
<select
value={selectedCriticality}
onChange={e => onCriticalityChange(e.target.value as Criticality | "all")}
className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
>
<option value="all">Toutes criticités</option>
<option value="high">Critique</option>
<option value="medium">Moyen</option>
<option value="low">Faible</option>
</select>
</div>
);
}