
import { NextRequest, NextResponse } from "next/server";

const SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL;

// GET: Check payment window status
export async function GET(request: NextRequest) {
  try {
    if (!SCRIPT_URL) {
      return NextResponse.json(
        { success: false, open: false, message: "Backend URL is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch(
      `${SCRIPT_URL}?action=paymentWindowStatus`,
      {
        method: "GET",
        cache: "no-store",
      }
    );

    const result = await response.json();

    return NextResponse.json(result, {
      status: response.ok ? 200 : response.status,
    });

  } catch (error) {
    console.error("Payment window check error:", error);

    return NextResponse.json(
      {
        success: false,
        open: false,
        message: "Unable to check registration status.",
      },
      { status: 500 }
    );
  }
}

// POST: Existing registration submission
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!SCRIPT_URL) {
      return NextResponse.json(
        { success: false, message: "Backend URL is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const result = await response.json();

    return NextResponse.json(result, {
      status: response.ok ? 200 : response.status,
    });

  } catch (error) {
    console.error("Registration API error:", error);

    return NextResponse.json(
      {
        success: false,
        verified: false,
        message: "Unable to contact the registration service.",
      },
      { status: 500 }
    );
  }
}
