import mongoose from "mongoose";

import User from "../../../modal/User";

const MONGODB_URI =
  process.env.DATABASE_URL;

async function ConnectDB() {
  if (
    mongoose.connection.readyState >=
    1
  ) {
    return;
  }

  await mongoose.connect(MONGODB_URI);
}

export async function POST(request) {
  const {
    name,
    email,
    password,
  } = await request.json();

  await ConnectDB();

  const user = await User.create({
    name,
    email,
    password,
  });

  return Response.json(user);
}