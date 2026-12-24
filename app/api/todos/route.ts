import { connection } from "next/server";
import { readJson } from "@/lib/read-json";
import { addTodo, listTodos, setDone } from "@/lib/todos";

const badRequest = (error: string) => Response.json({ error }, { status: 400 });

// Without connection() Next.js would answer with the list as it was at build time.
export async function GET() {
  await connection();
  return Response.json(listTodos());
}

export async function POST(request: Request) {
  const { text } = await readJson(request.body);
  if (typeof text !== "string" || !text.trim() || text.length > 200) {
    return badRequest("text must be 1 to 200 characters");
  }
  return Response.json(addTodo(text.trim()), { status: 201 });
}

export async function PATCH(request: Request) {
  const { id, done } = await readJson(request.body);
  if (typeof id !== "number" || typeof done !== "boolean") {
    return badRequest("id must be a number and done must be true or false");
  }
  const todo = setDone(id, done);
  return todo ? Response.json(todo) : Response.json({ error: "no such todo" }, { status: 404 });
}
