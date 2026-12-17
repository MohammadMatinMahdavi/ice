import { NextResponse } from "next/server";

export const revalidate = 3600;

const allowedExtensions = new Set(["jpg", "jpeg", "png", "webp", "avif", "gif"]);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey) {
    return NextResponse.json({ error: "Image storage is not configured." }, { status: 503 });
  }

  try {
    const { path } = await params;
    if (!path.length || path.some((part) => !part || part === "." || part === ".." || part.includes("/") || part.includes("\\"))) {
      return NextResponse.json({ error: "Invalid image path." }, { status: 400 });
    }

    const extension = path[path.length - 1].split(".").pop()?.toLowerCase();
    if (!extension || !allowedExtensions.has(extension)) {
      return NextResponse.json({ error: "Unsupported image format." }, { status: 400 });
    }

    const objectPath = path.map(encodeURIComponent).join("/");
    const endpoint = new URL("/storage/v1/object/public/plixo-images/" + objectPath, supabaseUrl);
    const upstream = await fetch(endpoint, {
      headers: {
        apikey: anonKey,
        ...(anonKey.startsWith("eyJ") ? { Authorization: "Bearer " + anonKey } : {}),
      },
      next: { revalidate: 3600 },
    });

    if (!upstream.ok) {
      const details = (await upstream.text()).slice(0, 500);
      console.error("Supabase image request failed:", { status: upstream.status, path: objectPath, details });
      return NextResponse.json(
        { error: "Image could not be loaded.", storageStatus: upstream.status, details },
        { status: upstream.status },
      );
    }

    const contentType = upstream.headers.get("content-type") || "application/octet-stream";
    if (!contentType.startsWith("image/")) {
      return NextResponse.json({ error: "Storage returned a non-image response.", contentType }, { status: 502 });
    }

    return new Response(upstream.body, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Homepage image proxy failed:", error);
    return NextResponse.json({ error: "Image proxy is temporarily unavailable." }, { status: 500 });
  }
}
