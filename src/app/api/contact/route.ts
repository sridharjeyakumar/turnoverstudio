import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { buildLead } from "@/models/Lead";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body || {};

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email and message are required" },
        { status: 400 }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    const db = await getDb();
    const lead = buildLead({ name, email, message, source: "contact-page" });
    await db.collection("leads").insertOne(lead);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Unable to submit message right now" },
      { status: 500 }
    );
  }
}
