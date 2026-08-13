import { createFileRoute, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/ProductCard";
import { latestProducts } from "@/data/catalog";

export const Route = createFileRoute("/achados")({
  head: () => ({
    meta: [
      { title: "Achados da semana — Thanda Store" },
      {
        name: "description",
        content:
          "Os garimpos mais recentes da Thanda nos melhores sites de vendas: novidades de casa, cozinha e presentes com preço e desconto atualizados.",
      },
      { property: "og:title", content: "Achados da semana — Thanda Store" },
      {
        property: "og:description",
        content:
          "Os produtos mais recentes garimpados pela Thanda, com preço ao vivo dos melhores sites de vendas.",
      },
    ],
  }),
  component: AchadosPage,
});

function AchadosPage() {
  const items = latestProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 pb-28 lg:pb-14">
      <nav className="text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>{" "}
        / <span className="text-foreground">Achados</span>
      </nav>

      <header className="mt-6 max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.4em] text-primary">Novidades</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-foreground md:text-5xl">
          ✨ Achados da semana
        </h1>
        <p className="mt-3 text-muted-foreground">
          Tudo que a Thanda garimpou por último nos melhores sites de vendas — preço e % OFF lidos
          ao vivo e atualizados a cada 30 minutos.
        </p>
      </header>

      <div className="hairline-gold my-10 h-px" />

      {items.length ? (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
          Novos achados chegam em breve.
        </p>
      )}
    </div>
  );
}
