import { RepoFile } from "@/types";
import CriticalityBadge from "./CriticalityBadge";
export default function FileRow({ file }: { file: RepoFile }) {
const isCritical = file.criticality === "high";
return (
<tr className={isCritical ? "bg-red-50" : "hover:bg-slate-50"}>
<td className="px-3 py-2 font-medium text-slate-700">{file.name}</td>
<td className="px-3 py-2 text-slate-500 font-mono text-xs">{file.path}</td>
<td className="px-3 py-2 text-slate-500">{file.language}</td>
<td className="px-3 py-2 text-slate-500">{file.type}</td>
<td className="px-3 py-2 text-slate-500">{file.size} Ko</td>
<td className="px-3 py-2"><CriticalityBadge level={file.criticality} /></td>
</tr>
);
}