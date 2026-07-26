import { NextResponse } from "next/server";
import { getCitizen } from "@/lib/store";

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  const citizen = getCitizen(params.id);
  if (!citizen) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(citizen);
}
