import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, preferredMode, preferredTime, message } = body;

    // Validate required fields
    if (!name || !email || !preferredMode || !preferredTime || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // In a production environment, you would:
    // 1. Send an email using a service like SendGrid, Resend, or Nodemailer
    // 2. Save to a database
    // 3. Send a notification

    // For now, we'll just log the data
    console.log("Contact form submission:", {
      name,
      email,
      preferredMode,
      preferredTime,
      message,
      timestamp: new Date().toISOString(),
    });

    // Simulate a delay (remove in production)
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      { message: "Message received successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

