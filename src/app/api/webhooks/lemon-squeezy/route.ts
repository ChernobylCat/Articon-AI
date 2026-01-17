import { IOrder } from "@/lib/database/models/order.model";
import {
  connectAndCreateLicense,
  connectAndCreateOrder,
  connectAndUpdateLicense,
} from "@/server/actions/auth/payment";
import { connectAndGetUserByClerkId } from "@/server/actions/auth/user";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  // Get the headers
  const headerPayload = headers();
  const x_event_name = headerPayload.get("X-Event-Name");
  const x_signature = headerPayload.get("X-Signature");

  // If there are no headers, error out
  if (!x_event_name || !x_signature) {
    return new Response("Error occured -- no lemon event headers", {
      status: 400,
    });
  }

  // Get the body
  const payload = await req.json();

  const user = await connectAndGetUserByClerkId(
    payload.meta.custom_data.user_id
  );

  if (x_event_name === "order_created") {
    console.log("order_created", user._id);
    const newOrder = await connectAndCreateOrder(user._id, payload);

    return NextResponse.json({
      message: "OK",
      orderDetail: newOrder,
    });
  }

  if (x_event_name === "order_refunded") {
    console.log("order_refunded");
    return NextResponse.json({
      message: "OK",
    });
  }

  if (x_event_name === "license_key_created") {
    console.log("license_key_created", user._id);

    const newLicense = await connectAndCreateLicense(user._id, payload);

    return NextResponse.json({
      message: "OK",
      licenseDetail: newLicense,
    });
  }

  if (x_event_name === "license_key_updated") {
    console.log("license_key_updated");

    const updatedLicense = await connectAndUpdateLicense(
      String(payload.data.id),
      payload
    );

    return NextResponse.json({
      message: "OK",
      updatedLicense: updatedLicense,
    });
  }

  return new Response("", { status: 200 });
}
