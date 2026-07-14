import { RepoFile } from "@/types";
import CriticalityBadge from "./CriticalityBadge";

const FILE_TYPE_LABEL: Record<RepoFile["type"], string> = {
  source: "Code source",
  config: "Configuration",
  test: "Test",
  documentation: "Documentation",
  infrastructure: "Infrastructure",
  secret: "Secret",
};

function formatDisplayPath(path: string): string {
  return path
    .replace(/^src\//, "")
    .replace(/^modules\//, "")
    .replace(/^pipelines\//, "");
}

export default function FileRow({ file }: { file: RepoFile }) {
  const isCritical =
    file.criticality === "critical" || file.criticality === "high";
  const displayPath = formatDisplayPath(file.path);

  return (
    <tr
      className={
        isCritical
          ? "border-l-4 border-l-red-500 bg-red-50"
          : "border-l-4 border-l-transparent hover:bg-slate-50"
      }
    >
      <td className="px-4 py-3">
        <div className="flex flex-col gap-1">
          <span className="font-medium text-slate-800">{file.name}</span>
          {isCritical ? (
            <span className="text-xs font-medium text-red-700">
              Fichier a surveiller
            </span>
          ) : null}
        </div>
      </td>
      <td className="px-4 py-3">
        <span
          title={file.path}
          className="inline-flex max-w-[260px] truncate rounded bg-slate-100 px-2 py-1 font-mono text-xs text-slate-600"
        >
          {displayPath}
        </span>
      </td>
      <td className="px-4 py-3 text-slate-600">{file.language}</td>
      <td className="px-4 py-3 text-slate-600">{FILE_TYPE_LABEL[file.type]}</td>
      <td className="px-4 py-3 text-slate-600">{file.sizeKb.toFixed(1)} Ko</td>
      <td className="px-4 py-3">
        <CriticalityBadge level={file.criticality} />
      </td>
    </tr>
  );
}
