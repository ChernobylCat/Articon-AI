import { auth, currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  console.log("Hello World!");
  let WEBHOOK_SECRET;
  if (process.env.NODE_ENV === "production") {
    WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET_KEY;
  } else {
    WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET_KEY_DEV;
  }

  console.log("WEBHOOK_SECRET: ", WEBHOOK_SECRET, process.env.NODE_ENV);
  return new Response("Hello Response", { status: 200 });
}

export async function POST(req: NextRequest) {
  const payload = await req.json();

  // Get the userId from auth() -- if null, the user is not signed in
  const { userId } = auth();

  if (!userId) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  // Get the Backend API User object when you need access to the user's information
  const user = await currentUser();

  // Perform your Route Handler's logic with the returned user object
  console.log("Test POST Route: ", userId, await user, payload);

  return NextResponse.json({ user: user }, { status: 200 });
}
