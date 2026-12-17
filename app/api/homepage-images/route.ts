import { NextResponse } from "next/server";

export const revalidate = 300;

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey) {
    return NextResponse.json(
      { error: "Image database is not configured." },
      { status: 503 },
    );
  }

  try {
    const endpoint = new URL("/rest/v1/homepage_images", supabaseUrl);
    endpoint.searchParams.set(
      "select",
      "key,section,title,type,image_path,alt_text,sort_order",
    );
    endpoint.searchParams.set("is_published", "eq.true");
    endpoint.searchParams.set("order", "sort_order.asc");

    const response = await fetch(endpoint, {
      headers: {
        apikey: anonKey,
        ...(anonKey.startsWith("eyJ")
          ? { Authorization: `Bearer ${anonKey}` }
          : {}),
      },
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      const upstreamError = await response.text();
      console.error("Supabase homepage images request failed:", {
        status: response.status,
        body: upstreamError.slice(0, 1500),
      });

      return NextResponse.json(
        {
          error: "Could not load homepage images.",
          upstreamStatus: response.status,
          details: upstreamError.slice(0, 1500),
        },
        { status: 502 },
      );
    }

    const rows = (await response.json()) as Array<{
      key: string;
      section: "service" | "portfolio";
      title: string;
      type: string | null;
      image_path: string;
      alt_text: string | null;
      sort_order: number;
    }>;

    const base = supabaseUrl.replace(/\/$/, "");
    const images = rows.map((row) => ({
      ...row,
      image_url: `${base}/storage/v1/object/public/plixo-images/${row.image_path
        .split("/")
        .map(encodeURIComponent)
        .join("/")}`,
    }));

    return NextResponse.json(images, {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
    });
  } catch (error) {
    console.error("Homepage images API failed:", error);
    return NextResponse.json(
      {
        error: "Image service is temporarily unavailable.",
        details: error instanceof Error ? error.message : "Unknown server error",
      },
      { status: 500 },
    );
  }
}
