import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey) {
    return NextResponse.json({ error: "Brand assets are not configured." }, { status: 503 });
  }

  try {
    const endpoint = new URL("/rest/v1/brand_assets", supabaseUrl);
    endpoint.searchParams.set("select", "key,title,asset_path,href,handle,sort_order");
    endpoint.searchParams.set("is_published", "eq.true");
    endpoint.searchParams.set("order", "sort_order.asc");
    const response = await fetch(endpoint, {
      headers: {
        apikey: anonKey,
        ...(anonKey.startsWith("eyJ") ? { Authorization: `Bearer ${anonKey}` } : {}),
      },
      cache: "no-store",
    });
    if (!response.ok) {
      const details = await response.text();
      console.error("Supabase brand assets request failed:", response.status, details.slice(0, 1000));
      return NextResponse.json({ error: "Could not load brand assets.", details: details.slice(0, 1000) }, { status: 502 });
    }
    const rows = await response.json() as Array<{
      key: string; title: string; asset_path: string; href: string | null;
      handle: string | null; sort_order: number;
    }>;
    return NextResponse.json(rows.map((row) => ({
      ...row,
      image_url: `/api/homepage-images/file/${row.asset_path.split("/").map(encodeURIComponent).join("/")}`,
    })), { headers: { "Cache-Control": "no-store, max-age=0" } });
  } catch (error) {
    console.error("Brand assets API failed:", error);
    return NextResponse.json({ error: "Brand assets are temporarily unavailable." }, { status: 500 });
  }
}
