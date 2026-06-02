import { getDb } from "@/lib/db";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const db = getDb();
  const { id } = await params;

  try {
    const body = (await request.json()) as any;
    const { title, description, completed } = body;

    const existing = await db
      .prepare("SELECT * FROM todos WHERE id = ?")
      .bind(id)
      .first<any>();

    if (!existing) {
      return new Response("Todo not found", { status: 404 });
    }

    const newTitle = title !== undefined ? title : existing.title;
    const newDescription =
      description !== undefined ? description : existing.description;

    let newCompleted = existing.completed;
    if (completed !== undefined) {
      newCompleted = completed ? 1 : 0;
    }

    const updated = await db
      .prepare(
        "UPDATE todos SET title = ?, description = ?, completed = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ? RETURNING *",
      )
      .bind(newTitle, newDescription, newCompleted, id)
      .first<any>();

    return Response.json(updated);
  } catch (error: any) {
    return new Response(error.message || "Invalid request", { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const db = getDb();
  const { id } = await params;

  try {
    const existing = await db
      .prepare("SELECT * FROM todos WHERE id = ?")
      .bind(id)
      .first<any>();

    if (!existing) {
      return new Response("Todo not found", { status: 404 });
    }

    await db.prepare("DELETE FROM todos WHERE id = ?").bind(id).run();

    return Response.json({ success: true, id });
  } catch (error: any) {
    return new Response(error.message || "Invalid request", { status: 400 });
  }
}
