import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function GET(request: NextRequest, { params }: { params: Promise<{ filename: string[] }> }) {
  const { filename } = await params;
  const filenamePath = Array.isArray(filename) ? filename.join("/") : filename;

  const url = `${API_URL}/api/stream/${filenamePath}`;

  const range = request.headers.get("range");
  const headers: HeadersInit = {};

  if (range) {
    headers["Range"] = range;
  }

  try {
    const response = await fetch(url, {
      method: "GET",
      headers,
    });

    const responseHeaders = new Headers();
    response.headers.forEach((value, key) => {
      if (key === "content-type" || key === "content-length" || key === "content-range" || key === "accept-ranges" || key === "cache-control") {
        responseHeaders.set(key, value);
      }
    });

    responseHeaders.set("Access-Control-Allow-Origin", "*");
    responseHeaders.set("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
    responseHeaders.set("Access-Control-Allow-Headers", "Range");

    return new NextResponse(response.body, {
      status: response.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Error proxying video stream:", error);
    return NextResponse.json({ error: "Failed to stream video" }, { status: 500 });
  }
}

export async function HEAD(request: NextRequest, { params }: { params: Promise<{ filename: string[] }> }) {
  const { filename } = await params;
  const filenamePath = Array.isArray(filename) ? filename.join("/") : filename;

  const url = `${API_URL}/api/stream/${filenamePath}`;

  try {
    const response = await fetch(url, {
      method: "HEAD",
    });

    const responseHeaders = new Headers();
    response.headers.forEach((value, key) => {
      if (key === "content-type" || key === "content-length" || key === "content-range" || key === "accept-ranges") {
        responseHeaders.set(key, value);
      }
    });

    return new NextResponse(null, {
      status: response.status,
      headers: responseHeaders,
    });
  } catch (error) {
    console.error("Error getting video headers:", error);
    return NextResponse.json({ error: "Failed to get video info" }, { status: 500 });
  }
}
