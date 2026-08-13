import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ProductCard } from "@/components/ProductCard";
import { getCategory, productsByCategory, type Product } from "@/data/catalog";

export const Route = createFileRoute("/categoria/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { category, items: productsByCategory(params.slug) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Categoria indisponível — Thanda Store" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { category } = loaderData;
    const title = `${category.name} — Thanda Store`;
    return {
      meta: [
        { title },
        {
          name: "description",
          content: `${category.tagline}. Achados de ${category.name} selecionados.`,
        },
        { property: "og:title", content: title },
        { property: "og:description", content: category.tagline },
      ],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { category, items } = Route.useLoaderData();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14">
      <nav className="text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">
          Home
        </Link>{" "}
        / <span className="text-foreground">{category.name}</span>
      </nav>

      <header className="mt-6">
        <span className="text-4xl" aria-hidden>
          {category.emoji}
        </span>
        <h1 className="mt-3 font-display text-4xl font-semibold text-foreground md:text-5xl">
          {category.name}
        </h1>
        <p className="mt-2 text-muted-foreground">{category.tagline}</p>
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
          Ainda estamos garimpando produtos para esta categoria. Volte em breve.
        </p>
      )}
    </div>
  );
}
