import { Suspense } from "react";
import { connection } from "next/server";
import { listTodos } from "@/lib/todos";
import { Todos } from "./todos";

// Rendered on every visit, so the page always shows the current list.
async function CurrentTodos() {
  await connection();
  return <Todos initial={listTodos()} />;
}

export default function Home() {
  return (
    <main>
      <h1>My Next.js app</h1>
      <p>
        This list is rendered on the server and changed through <code>/api/todos</code>. Edit{" "}
        <code>app/page.tsx</code> to make the page yours.
      </p>
      <Suspense fallback={<p>Loading the list…</p>}>
        <CurrentTodos />
      </Suspense>
    </main>
  );
}
