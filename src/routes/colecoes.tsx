import { createFileRoute, Link } from "@tanstack/react-router";
import { collections, productsByCollection } from "@/data/catalog";

export const Route = createFileRoute("/colecoes")({
  head: () => ({
    meta: [
      { title: "Coleções — Thanda Store" },
      {
        name: "description",
        content:
          "Compre por contexto: presentes até R$100, produtos que parecem caros, mais vendidos da semana, essenciais para academia e outros achados.",
      },
      { property: "og:title", content: "Coleções — Thanda Store" },
      {
        property: "og:description",
        content: "Seleções por contexto para achar o produto certo em menos cliques.",
      },
    ],
  }),
  component: CollectionsPage,
});

function CollectionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <header className="max-w-2xl">
        <p className="text-[11px] uppercase tracking-[0.4em] text-primary">Thanda</p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-foreground md:text-5xl">
          Coleções
        </h1>
        <p className="mt-3 text-muted-foreground">
          As pessoas compram por contexto, não por categoria. Aqui cada coleção
          responde a uma intenção real.
        </p>
      </header>

      <div className="hairline-gold my-10 h-px" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {collections.map((c) => (
          <Link
            key={c.slug}
            to="/colecao/$slug"
            params={{ slug: c.slug }}
            className="card-lift flex flex-col justify-between rounded-2xl border border-border bg-card p-6"
          >
            <div>
              <span className="text-3xl" aria-hidden>
                {c.emoji}
              </span>
              <h2 className="mt-4 font-display text-xl font-semibold text-foreground">
                {c.name}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
            </div>
            <p className="mt-6 text-xs uppercase tracking-widest text-primary">
              {productsByCollection(c.slug).length} produtos
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
