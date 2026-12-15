import { NextResponse } from "next/server";
import { unsubscribe } from "@/lib/subscribers";

// Unsubscribes. Two callers:
// - the button on /newsletter/unsubscribe: POST { token } as JSON;
// - Gmail/Outlook's own "Unsubscribe" button (List-Unsubscribe-Post one-click):
//   POST to ?token=… with the form body "List-Unsubscribe=One-Click".
export async function POST(request) {
  try {
    let token = new URL(request.url).searchParams.get("token");
    if (!token && request.headers.get("content-type")?.includes("application/json")) {
      token = (await request.json()).token;
    }
    if (!unsubscribe(token)) {
      return NextResponse.json({ error: "This link is invalid." }, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Newsletter unsubscribe error:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again later." }, { status: 500 });
  }
}
