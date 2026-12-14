import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactInquirySchema } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(clientKey) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  requestLog.set(clientKey, timestamps);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp = forwardedFor?.split(",")[0]?.trim() || "local";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const parsed = contactInquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Please fix the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Silently succeed if honeypot field was filled by a bot
    if (parsed.data.website.length > 0) {
      return NextResponse.json(
        { message: "Thank you. Your inquiry has been received." },
        { status: 201 }
      );
    }

    const inquiry = await prisma.contactInquiry.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        serviceType: parsed.data.serviceType,
        message: parsed.data.message,
        status: "NEW",
      },
      select: {
        id: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        id: inquiry.id,
        message: "Thank you! Your inquiry has been saved and Mohammad will respond shortly.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact inquiry submission failed:", error);
    return NextResponse.json(
      { error: "Unable to submit your inquiry right now. Please email directly instead." },
      { status: 500 }
    );
  }
}
