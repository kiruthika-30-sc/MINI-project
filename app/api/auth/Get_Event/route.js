import { connectDB } from "@/lib/db";
import AddEvent from "@/models/AddEvent";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function GET(req)
{
  try{
    await connectDB();
    console.log("igh");
    const res = await AddEvent.find().limit(4);
    console.log(res)


    return new Response(JSON.stringify(res), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

}