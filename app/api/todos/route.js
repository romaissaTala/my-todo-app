// app/api/todos/route.js
import connectDB from '@/lib/mongodb';
import Todo from '@/models/Todo';

// GET all todos
export async function GET() {
  try {
    await connectDB();

    console.log("🔵 Running Todo.find() query updating"); // 👈 ADD THIS

    const todos = await Todo.find({}).sort({ createdAt: -1 });

    console.log("🟢 Todos fetched:", todos.length); // 👈 ADD THIS

    return Response.json(todos);
  } catch (error) {
    console.error("❌ GET TODOS ERROR:", error);
    return Response.json({ error: 'Failed to fetch todos' }, { status: 500 });
  }
}
// POST create new todo
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();

    // Mongoose validates automatically based on your schema
    const todo = await Todo.create({ text: body.text });

    return Response.json(todo, { status: 201 });
  } catch (error) {
    // Mongoose validation errors (e.g. empty text) come here
    return Response.json({ error: error.message }, { status: 400 });
  }
}