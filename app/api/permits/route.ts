import { NextResponse } from "next/server";
import { getPermits, createPermit } from "@/lib/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") as "pending" | "approved" | "rejected" | null;
  return NextResponse.json(getPermits(status ?? undefined));
}

export async function POST(request: Request) {
  const body = await request.json();
  const { citizenId, type, description } = body;
  if (!citizenId || !type || !description) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const permit = createPermit({ citizenId, type, description });
  return NextResponse.json(permit, { status: 201 });
}
