import { getDb } from "@/lib/db";

export async function GET() {
  const db = getDb();
  const todos = await db
    .prepare("SELECT * FROM todos ORDER BY created_at DESC")
    .all<any>();
  return Response.json(todos.results || []);
}

export async function POST(request: Request) {
  const db = getDb();
  try {
    const body = (await request.json()) as any;
    const { title, description } = body;
    if (!title || typeof title !== "string" || !title.trim()) {
      return new Response("Title is required", { status: 400 });
    }
    const newTodo = await db
      .prepare(
        "INSERT INTO todos (title, description) VALUES (?, ?) RETURNING *",
      )
      .bind(title.trim(), description || "")
      .first<any>();
    return Response.json(newTodo, { status: 201 });
  } catch (error: any) {
    return new Response(error.message || "Invalid request", { status: 400 });
  }
}
