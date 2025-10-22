// app/api/events/route.js
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import AddEvent from "@/models/AddEvent";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const title = formData.get("title");
    const date = formData.get("date");
    const location = formData.get("location");
    const description = formData.get("description");
    const imageFile = formData.get("image");
    const RegistrationFee = formData.get("registrationFee");
    const MaximumGuest = formData.get("maximumGuest");
    const SpecialAppearence = formData.get("specialAppearence");
    const Organization = formData.get("Organization");

   const Event_Id = `EVT-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    console.log(Event_Id);

    let imageUrl = "";
    if (imageFile && imageFile.name) {
      // For now, store base64 (you can use Cloudinary later)
      const buffer = Buffer.from(await imageFile.arrayBuffer());
      imageUrl = `data:${imageFile.type};base64,${buffer.toString("base64")}`;
    }

    await connectDB();
    const newEvent = await AddEvent.create({
      title,
      date,
      location,
      RegistrationFee,
      description,
      MaximumGuest,
      SpecialAppearence,
      Organization,
      Event_Id,
      imageUrl,
    });

    return NextResponse.json({ success: true, event: newEvent });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function GET(req) {
  try {
    await connectDB();

    const events = await AddEvent.find().sort({ date: -1 });
    return NextResponse.json(events);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
