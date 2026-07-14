import Link from "next/link";
import { repositories } from "@/data/repositories";

export default function HomePage() {
  return (
    <main style={{ padding: "2rem" }}>
      <h1>Repositories</h1>
      <ul>
        {repositories.map((repo) => (
          <li key={repo.id}>
            <Link href={`/repositories/${repo.slug}`}>
              <strong>{repo.name}</strong>
            </Link>
            {" — "}
            {repo.description}
          </li>
        ))}
      </ul>
    </main>
  );
}