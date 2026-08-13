import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/ProductCard";
import { getCollection, productsByCollection, type Product } from "@/data/catalog";

export const Route = createFileRoute("/colecao/$slug")({
  loader: ({ params }) => {
    const collection = getCollection(params.slug);
    if (!collection) throw notFound();
    return { collection, items: productsByCollection(params.slug) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Coleção indisponível — Thanda Store" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { collection } = loaderData;
    const title = `${collection.name} — Thanda Store`;
    return {
      meta: [
        { title },
        { name: "description", content: collection.description },
        { property: "og:title", content: title },
        { property: "og:description", content: collection.description },
      ],
    };
  },
  component: CollectionPage,
});

function CollectionPage() {
  const { collection, items } = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <nav className="text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>{" "}
        /{" "}
        <Link to="/colecoes" className="hover:text-primary">
          Coleções
        </Link>{" "}
        / <span className="text-foreground">{collection.name}</span>
      </nav>

      <header className="mt-6 max-w-2xl">
        <span className="text-4xl" aria-hidden>
          {collection.emoji}
        </span>
        <h1 className="mt-3 font-display text-4xl font-semibold text-foreground md:text-5xl">
          {collection.name}
        </h1>
        <p className="mt-3 text-muted-foreground">{collection.description}</p>
      </header>

      <div className="hairline-gold my-10 h-px" />

      {items.length ? (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((p: Product) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-border bg-card p-10 text-center text-sm text-muted-foreground">
          Coleção em montagem. Novos achados chegam em breve.
        </p>
      )}
    </div>
  );
}
