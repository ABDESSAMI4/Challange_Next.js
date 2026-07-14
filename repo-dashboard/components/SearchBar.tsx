export default function SearchBar({
value, onChange,
}: { value: string; onChange: (v: string) => void }) {
return (
<input
type="text"
placeholder="Rechercher un fichier par nom..."
value={value}
onChange={e => onChange(e.target.value)}
className="w-full sm:w-72 border border-slate-300 rounded-lg px-3 py-2 text-sm
focus:outline-none focus:ring-2 focus:ring-indigo-400"
/>
);
}
