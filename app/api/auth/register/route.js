import { connectDB } from "@/lib/db";
import Details from "@/models/Details";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
await connectDB();
  const { name, email, password } = await req.json();
  const exist =  await Details.findOne({ email })
  if(exist)
    return NextResponse.json({ message: "User exists" }, { status: 400 });

  const hashed = await bcrypt.hash(password, 10);
  const user = await Details.create({ name, email, password: hashed });
  return NextResponse.json({ user });
}
