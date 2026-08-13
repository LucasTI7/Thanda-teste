import { ArrowUpRight, Check } from "lucide-react";
import type { Product } from "@/data/catalog";
import { usePrices, formatBRL } from "@/hooks/usePrices";
import { trackProductClick } from "@/lib/analytics";

function badgeClasses(product: Product) {
  const text = (product.badge ?? "").toLowerCase();
  if (product.isNew && !product.badge) return "bg-info text-info-foreground";
  if (text.includes("top")) return "bg-success text-success-foreground";
  if (text.includes("mais desejado")) return "bg-warning text-warning-foreground";
  if (text.includes("custo") || text.includes("emocionante")) return "bg-info text-info-foreground";
  if (text.includes("presentão")) return "bg-warning text-warning-foreground";
  return "btn-brand";
}


export function ProductCard({ product }: { product: Product }) {
  const { data } = usePrices();
  const info = data?.[product.id];

  return (
    <a
      href={product.url}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      onClick={() => {
        void trackProductClick({
          productId: product.id,
          productName: product.name,
          category: product.category,
        });
      }}
      className="card-lift group flex flex-col overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="relative h-56 w-full shrink-0 bg-surface-2">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 size-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
        />
        {(product.badge || product.isNew) && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold ${badgeClasses(product)}`}
          >
            {product.badge ?? "Novo"}
          </span>
        )}
        {info?.discount != null && info.discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-destructive px-2.5 py-1 text-[11px] font-bold text-destructive-foreground">
            {info.discount}% OFF
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <h3 className="line-clamp-2 text-sm font-medium leading-snug text-foreground">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-xs text-muted-foreground">{product.description}</p>

        <div className="min-h-[46px]">
          {info?.price != null ? (
            <>
              {info.originalPrice != null && (
                <p className="text-xs text-muted-foreground line-through">
                  {formatBRL(info.originalPrice)}
                </p>
              )}
              <p className="font-display text-xl font-semibold text-foreground">
                {formatBRL(info.price)}
              </p>
            </>
          ) : (
            <p className="text-xs text-muted-foreground">Preço atualizado</p>
          )}
        </div>

        <ul className="mt-auto space-y-1.5">
          {product.benefits.slice(0, 3).map((b) => (
            <li key={b} className="flex items-start gap-1.5 text-xs text-muted-foreground">
              <Check className="mt-0.5 size-3 shrink-0 text-primary" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <span className="btn-brand mt-1 inline-flex w-full items-center justify-center gap-1 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-widest">
          🔥 Ver Oferta
          <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
        <span className="mt-1 block text-center text-[10px] text-muted-foreground">
          Você será redirecionado ao site da oferta
        </span>
      </div>
    </a>
  );
}
