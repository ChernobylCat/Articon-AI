import { Webhook } from "svix";
import { headers } from "next/headers";
import { clerkClient, WebhookEvent } from "@clerk/nextjs/server";
import {
  CLERK_WEBHOOK_SECRET_KEY,
  CLERK_WEBHOOK_SECRET_KEY_DEV,
} from "@/constant";
// import { createUser } from "@/server/actions/auth/user";
import { NextRequest, NextResponse } from "next/server";
import { createUser } from "@/server/actions/auth/user";

export async function POST(req: Request) {
  // You can find this in the Clerk Dashboard -> Webhooks -> choose the endpoint
  if (process.env.NODE_ENV === "production") {
    if (!CLERK_WEBHOOK_SECRET_KEY) {
      throw new Error(
        "Please add CLERK_WEBHOOK_SECRET_KEY from Clerk Dashboard to .env or .env.local"
      );
    }
  } else {
    if (!CLERK_WEBHOOK_SECRET_KEY_DEV) {
      throw new Error(
        "Please add CLERK_WEBHOOK_SECRET_KEY_DEV from Clerk Dashboard to .env or .env.local"
      );
    }
  }

  let WEBHOOK_SECRET;
  if (process.env.NODE_ENV === "production") {
    WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET_KEY;
  } else {
    WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET_KEY_DEV;
  }

  // Get the headers
  const headerPayload = headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response("Error occured -- no svix headers", {
      status: 400,
    });
  }

  // Get the body
  const payload = await req.json();
  const body = JSON.stringify(payload);

  // Create a new Svix instance with your secret.
  const wh = new Webhook(WEBHOOK_SECRET!);

  let evt: WebhookEvent;

  // Verify the payload with the headers
  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
  } catch (err) {
    console.error("Error verifying webhook:", err);
    return new Response("Error occured", {
      status: 400,
    });
  }

  // Do something with the payload
  // For this guide, you simply log the payload to the console
  const { id } = evt.data;
  const eventType = evt.type;

  console.log(`Webhook with and ID of ${id} and type of ${eventType}`);
  console.log("Webhook body:", body);

  if (eventType === "user.created") {
    const { id, first_name, last_name, email_addresses, username, image_url } =
      evt.data;

    const userData: CreateUserParams = {
      clerkId: id,
      firstName: first_name,
      lastName: last_name,
      username,
      photoProfile: image_url,
      emailAddress: email_addresses[0].email_address,
    };

    const newUser = await createUser(userData);

    // Set Public Metadata
    if (newUser) {
      await clerkClient.users.updateUserMetadata(id, {
        publicMetadata: {
          userId: newUser._id,
        },
      });
    }

    return NextResponse.json({
      message: "OK",
      user: newUser,
    });
  }

  return new Response("", { status: 200 });
}
