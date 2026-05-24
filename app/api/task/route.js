import mongoose from "mongoose";
import Task from "../../../modal/Task";

const MONGODB_URI = process.env.DATABASE_URL;

async function ConnectDB() {
  if (mongoose.connection.readyState === 1) return;
  await mongoose.connect(MONGODB_URI);
}

export async function GET() {
  await ConnectDB();
  const tasks = await Task.find().sort({ createdAt: -1 });
  return Response.json(tasks);
}

export async function POST(request) {
  const { title } = await request.json();

  if (!title) {
    return Response.json({ error: "Title is required" }, { status: 400 });
  }

  await ConnectDB();
  const task = await Task.create({ title });
  return Response.json(task);
}
