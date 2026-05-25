import connectDB from '@/lib/mongodb';
import Todo from '@/models/Todo';


export async function PATCH(request, context) {
  const params = await context.params;

  try {
    await connectDB();
    const body = await request.json();

    const todo = await Todo.findByIdAndUpdate(
      params.id,
      { done: body.done },
      { returnDocument: "after" } // ✅ fix warning
    );

    if (!todo) {
      return Response.json({ error: "Not found" }, { status: 404 });
    }

    return Response.json(todo);
  } catch (error) {
    console.error("PATCH ERROR:", error); // 👈 ADD THIS
    return Response.json({ error: error.message }, { status: 400 });
  }
}


export async function DELETE(request, context) {
  const params = await context.params;

  try {
    await connectDB();

    await Todo.findByIdAndDelete(params.id);

    return new Response(null, { status: 204 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}