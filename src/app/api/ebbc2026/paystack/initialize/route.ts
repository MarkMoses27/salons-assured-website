import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      ok: false,
      message: "Online ticket payments for Elevate 2026 are closed. Contact SAK for payment enquiries.",
    },
    { status: 410 },
  );
}
