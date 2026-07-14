import { RepoFile } from "@/types";
import FileRow from "./FileRow";
export default function FileTable({ files }: { files: RepoFile[] }) {
if (files.length === 0) {
return <p className="text-sm text-slate-400 py-6">Aucun fichier ne correspond à ta recherche.</p>;
}
return (
<div className="overflow-x-auto rounded-lg border border-slate-200">
<table className="w-full text-sm">
<thead className="bg-slate-800 text-white text-left">
<tr>
<th className="px-3 py-2">Nom</th>
<th className="px-3 py-2">Chemin</th>
<th className="px-3 py-2">Langage</th>
<th className="px-3 py-2">Type</th>
<th className="px-3 py-2">Taille</th>
<th className="px-3 py-2">Criticité</th>
</tr>
</thead>
<tbody>
{files.map(f => <FileRow key={f.id} file={f} />)}
</tbody>
</table>
</div>
);
}