import { NextResponse } from "next/server";
import { getPermit, updatePermitStatus } from "@/lib/store";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const permit = getPermit(params.id);
  if (!permit) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(permit);
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const body = await request.json();
  const { status } = body;
  if (!status || !["approved", "rejected"].includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }
  const permit = updatePermitStatus(params.id, status);
  if (!permit) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(permit);
}
