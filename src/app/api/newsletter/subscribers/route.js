import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/adminAuth";
import { listSubscribers } from "@/lib/subscribers";

// Lists newsletter subscribers. Private: needs `Authorization: Bearer <NEWSLETTER_ADMIN_TOKEN>`,
// and like /api/newsletter/send it should be blocked by nginx for outside traffic.
//
//   GET /api/newsletter/subscribers                    everyone, with counts per status
//   GET /api/newsletter/subscribers?status=confirmed   only one status (pending, confirmed, unsubscribed)

export const dynamic = "force-dynamic";

const STATUSES = ["pending", "confirmed", "unsubscribed"];

export async function GET(request) {
  if (!isAdmin(request)) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const status = request.nextUrl.searchParams.get("status");
  if (status && !STATUSES.includes(status)) {
    return NextResponse.json({ error: `status must be one of: ${STATUSES.join(", ")}` }, { status: 400 });
  }

  try {
    return NextResponse.json(listSubscribers(status), { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("Newsletter subscribers list error:", err);
    return NextResponse.json({ error: "Could not read subscribers" }, { status: 500 });
  }
}
