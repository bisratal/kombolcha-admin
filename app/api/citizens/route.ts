import { NextResponse } from "next/server";
import { getCitizens, createCitizen } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getCitizens());
}

export async function POST(request: Request) {
  const body = await request.json();
  const { fullName, phone, address } = body;
  if (!fullName || !phone || !address) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  const citizen = createCitizen({ fullName, phone, address });
  return NextResponse.json(citizen, { status: 201 });
}
