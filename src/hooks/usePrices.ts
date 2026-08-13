import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getPrices, PRICE_REFRESH_MS, type PriceMap } from "@/lib/prices.functions";

export function usePrices() {
  const fetchPrices = useServerFn(getPrices);

  return useQuery<PriceMap>({
    queryKey: ["ml-prices"],
    queryFn: () => fetchPrices(),
    staleTime: PRICE_REFRESH_MS,
    refetchInterval: PRICE_REFRESH_MS,
    refetchOnWindowFocus: false,
  });
}

export function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
}
