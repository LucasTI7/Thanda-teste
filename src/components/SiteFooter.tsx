import { Link } from "@tanstack/react-router";
import { categories, collections } from "@/data/catalog";
import { socials } from "@/data/socials";
import logoAsset from "@/assets/thanda-logo.png.asset.json";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <img
              src={logoAsset.url}
              alt="Thanda Store"
              width={170}
              height={99}
              className="h-12 w-auto"
            />
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Curadoria de achados dos melhores sites de vendas. Selecionamos, você compra com
              segurança direto na plataforma.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socials.map(({ name, url, Icon }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${name} da Thanda Store`}
                  className="rounded-full border border-border p-2.5 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Categorias
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/categoria/$slug"
                    params={{ slug: c.slug }}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Coleções
            </p>
            <ul className="space-y-2 text-sm">
              {collections.map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/colecao/$slug"
                    params={{ slug: c.slug }}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Thanda Store. Como participante de programas de afiliados,
          podemos receber comissão pelas compras qualificadas — sem custo adicional para você.
        </p>
      </div>
    </footer>
  );
}
