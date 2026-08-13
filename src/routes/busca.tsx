import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import { Search, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { searchProducts } from "@/lib/search";

const searchSchema = z.object({
  q: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/busca")({
  head: () => ({
    meta: [
      { title: "Buscar — Thanda Store" },
      {
        name: "description",
        content:
          "Pesquise produtos selecionados pela Thanda por nome, categoria, coleção ou contexto.",
      },
    ],
  }),
  validateSearch: zodValidator(searchSchema),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();

  const results = searchProducts(q);
  const hasQuery = q.trim().length > 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-28 lg:pb-14">
      <nav className="text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>{" "}
        / <span className="text-foreground">Buscar</span>
      </nav>

      <h1 className="mt-6 font-display text-3xl font-semibold text-foreground md:text-4xl">
        🔍 O que você está procurando?
      </h1>

      <form
        className="mt-6 relative"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Ex.: fone, bandeja, presente, academia..."
            autoFocus
            className="w-full rounded-full border border-border bg-surface py-3 pl-12 pr-12 text-sm text-foreground outline-none ring-primary ring-offset-2 ring-offset-background transition-all placeholder:text-muted-foreground focus-visible:ring-2"
            onChange={(e) => {
              const value = e.target.value;
              navigate({
                search: (prev) => ({ ...prev, q: value }),
                replace: true,
                resetScroll: false,
              });
            }}
          />
          {q && (
            <button
              type="button"
              onClick={() => {
                navigate({
                  search: (prev) => ({ ...prev, q: "" }),
                  replace: true,
                  resetScroll: false,
                });
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Limpar busca"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </form>

      {hasQuery ? (
        <div className="mt-8">
          <p className="text-sm text-muted-foreground">
            {results.length === 0
              ? `Nenhum resultado para "${q}"`
              : `${results.length} resultado${results.length === 1 ? "" : "s"} para "${q}"`}
          </p>

          {results.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-10 text-sm text-muted-foreground">
          <p className="mb-3">Dicas de busca:</p>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Nome do produto",
              "Categoria (ex.: tecnologia, casa)",
              "Coleção (ex.: presentes, achados)",
              "Benefício (ex.: organizador, prático)",
              "Emoji (ex.: 🔥, 🎁, 🏠)",
            ].map((tip) => (
              <li key={tip} className="flex items-center gap-2">
                <span className="inline-flex size-1.5 rounded-full bg-primary" />
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
