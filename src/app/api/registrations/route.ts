import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://script.google.com/macros/s/AKfycbyKn-IfKnt6PyRZj1CJHfWBnRaANjqCR60Jbj3fuP0ABw0wcusH88a6zsesjZa8l29yhw/exec", {
      next: { revalidate: 10 } // Cache for 10 seconds
    });

    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch from Google Sheets Web App" }, { status: res.status });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("API route error fetching sheet:", error);
    return NextResponse.json({ error: error.message || "Failed to fetch sheet data" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { applicationNumber, status } = await request.json();
    const res = await fetch("https://script.google.com/macros/s/AKfycbyKn-IfKnt6PyRZj1CJHfWBnRaANjqCR60Jbj3fuP0ABw0wcusH88a6zsesjZa8l29yhw/exec", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ applicationNumber, status })
    });
    if (!res.ok) {
      return NextResponse.json({ error: "Failed to update status in Google Sheet" }, { status: res.status });
    }
    const result = await res.json();
    return NextResponse.json({ result });
  } catch (error: any) {
    console.error("API route error updating status:", error);
    return NextResponse.json({ error: error.message || "Failed to update status" }, { status: 500 });
  }
}
