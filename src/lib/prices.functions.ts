import { createServerFn } from "@tanstack/react-start";
import { products } from "@/data/catalog";
import type { MlPrice } from "./ml-prices.server";

export const PRICE_REFRESH_MS = 30 * 60 * 1000; // 30 minutos

export type PriceMap = Record<string, MlPrice>;

const cache = new Map<string, MlPrice>();

export const getPrices = createServerFn({ method: "GET" }).handler(async (): Promise<PriceMap> => {
  const { fetchMlPrice } = await import("./ml-prices.server");
  const now = Date.now();

  const stale = products.filter((p) => {
    const cached = cache.get(p.id);
    return !cached || now - cached.updatedAt > PRICE_REFRESH_MS;
  });

  await Promise.all(
    stale.map(async (p) => {
      const result = await fetchMlPrice(p.url);
      const previous = cache.get(p.id);
      // se a leitura falhar, mantém o último valor conhecido
      if (result.price === null && previous?.price != null) {
        cache.set(p.id, { ...previous, updatedAt: now });
      } else {
        cache.set(p.id, result);
      }
    }),
  );

  const out: PriceMap = {};
  for (const p of products) {
    const value = cache.get(p.id);
    if (value) out[p.id] = value;
  }
  return out;
});
