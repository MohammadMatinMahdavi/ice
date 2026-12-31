export type HomepageImage = {
  key: string;
  section: "service" | "portfolio" | "process";
  title: string;
  type: string | null;
  image_path: string;
  alt_text: string | null;
  sort_order: number;
  image_url: string;
};

export type BrandAsset = {
  key: string;
  title: string;
  asset_path: string;
  href: string | null;
  handle: string | null;
  sort_order: number;
  image_url: string;
};

const REVALIDATE_SECONDS = 300;

const fallbackBrandAssets: BrandAsset[] = [
  { key: "instagram", title: "اینستاگرام", asset_path: "brand/social/instagram.png", href: "https://www.instagram.com/plixo.ir/", handle: "@plixo.ir", sort_order: 1, image_url: "/brand/social/instagram.png" },
  { key: "telegram", title: "تلگرام", asset_path: "brand/social/telegram.png", href: "https://t.me/plixo_ir", handle: "@plixo_ir", sort_order: 2, image_url: "/brand/social/telegram.png" },
  { key: "bale", title: "بله", asset_path: "brand/social/bale.png", href: "https://ble.ir/plixo_ir", handle: "@plixo_ir", sort_order: 3, image_url: "/brand/social/bale.png" },
  { key: "soroush", title: "سروش", asset_path: "brand/social/soroush.png", href: "https://splus.ir/plixo_ir", handle: "@plixo_ir", sort_order: 4, image_url: "/brand/social/soroush.png" },
  { key: "eitaa", title: "ایتا", asset_path: "brand/social/eitaa.png", href: "https://eitaa.com/plixo_ir", handle: "@plixo_ir", sort_order: 5, image_url: "/brand/social/eitaa.png" },
];

function getSupabaseConfig() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  return { url, anonKey };
}

function getAuthHeaders(anonKey: string) {
  return {
    apikey: anonKey,
    ...(anonKey.startsWith("eyJ") ? { Authorization: `Bearer ${anonKey}` } : {}),
  };
}

export function toProxiedImageUrl(path: string) {
  return `/api/homepage-images/file/${path
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
}

/**
 * Homepage media metadata, fetched once on the server and cached with ISR.
 * When Supabase is unavailable the page keeps working with local fallbacks.
 */
export async function getHomepageImages(): Promise<HomepageImage[]> {
  const config = getSupabaseConfig();
  if (!config) return [];

  try {
    const endpoint = new URL("/rest/v1/homepage_images", config.url);
    endpoint.searchParams.set("select", "key,section,title,type,image_path,alt_text,sort_order");
    endpoint.searchParams.set("is_published", "eq.true");
    endpoint.searchParams.set("order", "sort_order.asc");

    const response = await fetch(endpoint, {
      headers: getAuthHeaders(config.anonKey),
      next: { revalidate: REVALIDATE_SECONDS, tags: ["homepage-images"] },
    });

    if (!response.ok) {
      console.error("Supabase homepage images request failed:", response.status, (await response.text()).slice(0, 500));
      return [];
    }

    const rows = (await response.json()) as Array<Omit<HomepageImage, "image_url">>;
    if (!Array.isArray(rows)) return [];
    return rows
      .filter((row) => row && typeof row.image_path === "string")
      .map((row) => ({ ...row, image_url: toProxiedImageUrl(row.image_path) }));
  } catch (error) {
    console.error("Homepage images could not be loaded:", error);
    return [];
  }
}

/** Brand asset metadata with resilient local fallbacks. */
export async function getBrandAssets(): Promise<BrandAsset[]> {
  const config = getSupabaseConfig();
  if (!config) return fallbackBrandAssets;

  try {
    const endpoint = new URL("/rest/v1/brand_assets", config.url);
    endpoint.searchParams.set("select", "key,title,asset_path,href,handle,sort_order");
    endpoint.searchParams.set("is_published", "eq.true");
    endpoint.searchParams.set("order", "sort_order.asc");

    const response = await fetch(endpoint, {
      headers: getAuthHeaders(config.anonKey),
      next: { revalidate: REVALIDATE_SECONDS, tags: ["brand-assets"] },
    });

    if (!response.ok) {
      console.error("Supabase brand assets request failed:", response.status, (await response.text()).slice(0, 500));
      return fallbackBrandAssets;
    }

    const rows = (await response.json()) as Array<Omit<BrandAsset, "image_url">>;
    if (!Array.isArray(rows) || rows.length === 0) return fallbackBrandAssets;

    return rows
      .filter((row) => row && typeof row.key === "string" && typeof row.asset_path === "string")
      .map((row) => ({ ...row, image_url: toProxiedImageUrl(row.asset_path) }));
  } catch (error) {
    console.error("Brand assets could not be loaded:", error);
    return fallbackBrandAssets;
  }
}

export function indexBrandAssets(assets: BrandAsset[]) {
  return Object.fromEntries(assets.map((asset) => [asset.key, asset])) as Record<string, BrandAsset | undefined>;
}
