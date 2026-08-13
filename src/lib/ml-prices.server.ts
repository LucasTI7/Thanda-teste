export type MlPrice = {
  price: number | null;
  originalPrice: number | null;
  discount: number | null;
  updatedAt: number;
};

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

function parseAria(label: string): number | null {
  // "Agora: 231 reais com 79 centavos"
  const m = label.match(/(\d[\d.]*)\s*reais(?:\s*com\s*(\d+)\s*centavos)?/i);
  if (!m) return null;
  const int = Number(m[1]!.replace(/\./g, ""));
  const cents = m[2] ? Number(m[2]) : 0;
  if (!Number.isFinite(int)) return null;
  return int + cents / 100;
}

export function extractPrices(html: string): MlPrice {
  const labels = [...html.matchAll(/aria-label="((?:Antes|Agora)[^"]*)"/g)].map((m) => m[1]!);

  let originalPrice: number | null = null;
  let price: number | null = null;

  for (const label of labels) {
    if (price !== null) break;
    if (label.startsWith("Antes") && originalPrice === null) {
      originalPrice = parseAria(label);
    } else if (label.startsWith("Agora")) {
      price = parseAria(label);
    }
  }

  // fallback: primeiro preço "cheio" da página
  if (price === null) {
    const frac = html.match(
      /andes-money-amount__fraction"[^>]*>([\d.]+)<\/span>(?:.*?andes-money-amount__cents[^>]*>(\d+)<)?/s,
    );
    if (frac) {
      price = Number(frac[1]!.replace(/\./g, "")) + (frac[2] ? Number(frac[2]) / 100 : 0);
    }
  }

  if (originalPrice !== null && price !== null && originalPrice <= price) originalPrice = null;

  const discount =
    originalPrice && price ? Math.round(((originalPrice - price) / originalPrice) * 100) : null;

  return { price, originalPrice, discount, updatedAt: Date.now() };
}

export async function fetchMlPrice(url: string): Promise<MlPrice> {
  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "pt-BR,pt;q=0.9",
      },
    });
    if (!res.ok) return { price: null, originalPrice: null, discount: null, updatedAt: Date.now() };
    return extractPrices(await res.text());
  } catch {
    return { price: null, originalPrice: null, discount: null, updatedAt: Date.now() };
  }
}
