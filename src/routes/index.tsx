import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-thanda.jpg";
import { ProductCard } from "@/components/ProductCard";
import {
  collections,
  featuredCollectionSlugs,
  latestProducts,
  productsByCategory,
  productsByCollection,
} from "@/data/catalog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Thanda Store — Achados e ofertas dos melhores sites de vendas" },
      {
        name: "description",
        content:
          "Curadoria de produtos dos melhores sites de vendas organizada por categoria e por coleção: presentes até R$100, mais vendidos da semana, achados para casa e mais.",
      },
      {
        property: "og:title",
        content: "Thanda Store — Achados e ofertas dos melhores sites de vendas",
      },
      {
        property: "og:description",
        content:
          "Curadoria de produtos dos melhores sites de vendas organizada por categoria e por coleção: presentes até R$100, mais vendidos da semana, achados para casa e mais.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const emAlta = productsByCategory("em-alta").slice(0, 8);
  const novidades = latestProducts().slice(0, 8);
  const vitrine = featuredCollectionSlugs
    .map((slug) => collections.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <img
          src={heroImage}
          alt="Seleção de produtos premium em fundo preto com iluminação dourada"
          width={1600}
          height={1104}
          className="absolute inset-0 size-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-transparent" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-24 md:py-32">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.4em] text-primary">
              Curadoria THANDA. Selecionamos, você compra com segurança direto na plataforma.
            </p>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] text-foreground md:text-7xl">
              Os melhores achados
              <br />
              <span className="text-gold-gradient">dos melhores sites de vendas.</span>
            </h1>
            <p className="mt-6 max-w-lg text-base text-muted-foreground md:text-lg">
              A Thanda garimpa, testa o custo-benefício e organiza tudo por contexto — não só por
              categoria. Você acha o produto certo em menos cliques.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/achados"
                className="btn-brand inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <Sparkles className="size-4" /> Ver achados da semana
              </Link>
              <Link
                to="/categoria/$slug"
                params={{ slug: "promocoes" }}
                className="btn-brand-outline inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                💥 Promoções
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="hairline-gold mx-auto h-px max-w-7xl" />

      {/* Em alta */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionTitle
          title="🔥 Em Alta"
          subtitle="Os mais procurados da semana"
          action={{ label: "Ver tudo", to: "/categoria/$slug", params: { slug: "em-alta" } }}
        />
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {emAlta.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Novidades */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <SectionTitle
          title="✨ Novos achados"
          subtitle="Garimpados por último — preço ao vivo dos melhores sites de vendas"
          action={{ label: "Ver todos", to: "/achados" }}
        />
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {novidades.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Vitrine de coleções */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle
            title="Compre por contexto"
            subtitle="Coleções montadas para uma intenção real"
            action={{ label: "Ver todas", to: "/colecoes" }}
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {vitrine.map((c) => {
              const items = productsByCollection(c.slug).slice(0, 3);
              return (
                <Link
                  key={c.slug}
                  to="/colecao/$slug"
                  params={{ slug: c.slug }}
                  className="card-lift flex flex-col rounded-2xl border border-border bg-background p-5"
                >
                  <span className="text-3xl" aria-hidden>
                    {c.emoji}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                    {c.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{c.description}</p>
                  <div className="mt-5 flex gap-2">
                    {items.map((p) => (
                      <img
                        key={p.id}
                        src={p.image}
                        alt={p.name}
                        loading="lazy"
                        className="size-14 rounded-lg border border-border bg-surface-2 object-contain p-1"
                      />
                    ))}
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-primary">
                    Ver coleção <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Por que comprar pela THANDA? */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <SectionTitle title="Por que comprar pela THANDA?" />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ReasonCard
              emoji="🔎"
              title="A gente garimpa"
              description="Procuramos produtos que realmente chamam a atenção."
            />
            <ReasonCard
              emoji="💰"
              title="Procuramos custo-benefício"
              description="Não é só encontrar o mais barato."
            />
            <ReasonCard
              emoji="✨"
              title="Organizamos por ocasião"
              description="Presente, casa, academia, tecnologia..."
            />
            <ReasonCard
              emoji="🛒"
              title="Você compra na loja oficial"
              description="A compra acontece diretamente no site do vendedor."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionTitle({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: { label: string; to: string; params?: Record<string, string> };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-3xl font-semibold text-foreground">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action && (
        <Link
          to={action.to}
          {...(action.params ? { params: action.params } : {})}
          className="inline-flex items-center gap-1 text-sm font-semibold text-primary"
        >
          {action.label} <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}

function ReasonCard({
  emoji,
  title,
  description,
}: {
  emoji: string;
  title: string;
  description: string;
}) {
  return (
    <div className="card-lift rounded-2xl border border-border bg-background p-6">
      <span className="text-3xl" aria-hidden>
        {emoji}
      </span>
      <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
