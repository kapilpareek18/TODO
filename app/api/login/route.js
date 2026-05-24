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
  const { email, password } =
    await request.json();

  await ConnectDB();

  const user = await User.findOne({
    email,
    password,
  });

  if (!user) {
    return Response.json(
      {
        error:
          "Invalid Credentials",
      },
      {
        status: 401,
      }
    );
  }

  return Response.json(user);
}