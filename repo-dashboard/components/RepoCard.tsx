import Link from "next/link";
import { Repository } from "@/types";
import { getRiskLevel, getLanguages } from "@/lib/risk";
import CriticalityBadge from "./CriticalityBadge";
export default function RepoCard({ repo }: { repo: Repository }) {
const risk = getRiskLevel(repo);
const languages = getLanguages(repo);
return (
<Link
href={`/repos/${repo.id}`}
className="block rounded-xl border border-slate-200 p-5 hover:shadow-lg
hover:border-indigo-300 transition bg-white"
>
<div className="flex items-center justify-between mb-2">
<h3 className="font-semibold text-slate-800">{repo.name}</h3>
<CriticalityBadge level={risk} />
</div>
<p className="text-sm text-slate-500 mb-3">{repo.description}</p>
<div className="flex flex-wrap gap-1 mb-2">
{languages.map(lang => (
<span key={lang} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
{lang}
</span>
))}
</div>
<p className="text-xs text-slate-400">
{repo.files.length} fichiers · {repo.owner}
</p>
</Link>
);
}