import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

import { auth } from "@/lib/auth";
import { db } from "@/lib/mongodb";

const ALLOWED_BLOOD_GROUPS = new Set([
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
]);

export async function PATCH(request: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    name?: string;
    avatar?: string;
    bloodGroup?: string;
    district?: string;
    upazila?: string;
  };

  const name = body.name?.trim();
  const avatar = typeof body.avatar === "string" ? body.avatar.trim() : undefined;
  const bloodGroup = body.bloodGroup?.trim();
  const district = body.district?.trim();
  const upazila = body.upazila?.trim();

  if (!name) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }

  if (!bloodGroup || !ALLOWED_BLOOD_GROUPS.has(bloodGroup)) {
    return NextResponse.json(
      { error: "A valid blood group is required." },
      { status: 400 }
    );
  }

  if (!district) {
    return NextResponse.json({ error: "District is required." }, { status: 400 });
  }

  if (!upazila) {
    return NextResponse.json({ error: "Upazila is required." }, { status: 400 });
  }

  const userId = session.user.id;
  const users = db.collection("user");

  const filter = ObjectId.isValid(userId)
    ? { _id: new ObjectId(userId) }
    : { id: userId };

  const update = {
    $set: {
      name,
      avatar: avatar ?? "",
      bloodGroup,
      district,
      upazila,
      updatedAt: new Date(),
    },
  };

  const result = await users.updateOne(filter as never, update);

  if (result.matchedCount === 0) {
    // Better Auth may store the id as a string field depending on adapter.
    const fallback = await users.updateOne({ id: userId } as never, update);
    if (fallback.matchedCount === 0) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }
  }

  return NextResponse.json({ ok: true });
}
