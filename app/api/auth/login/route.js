import { connectDB } from "@/lib/db";
import Details from "@/models/Details";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {

    console.log("hl");
    await connectDB();
    const { email, password } = await req.json();

    // 1️⃣ Check if the user exists
    const user = await Details.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { message: "❌ User not found" },
        { status: 400 }
      );
    }

    // 2️⃣ Compare passwords
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return NextResponse.json(
        { message: "❌ Invalid password" },
        { status: 401 }
      );
    }

    // 3️⃣ Success
    return NextResponse.json({
      message: "✅ Login success",
      user: { id: user._id, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { message: "⚠️ Server error. Please try again later." },
      { status: 500 }
    );
  }
}
