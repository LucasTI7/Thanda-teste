import { Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Search } from "lucide-react";
import { categories } from "@/data/catalog";
import logoAsset from "@/assets/thanda-logo.png.asset.json";
import { socials } from "@/data/socials";

function HeaderSearch({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const navigate = useNavigate({ from: "/" });

  return (
    <form
      className={className}
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        const q = new FormData(form).get("q") as string;
        if (q.trim()) {
          navigate({ to: "/busca", search: { q: q.trim() } });
          onNavigate?.();
        }
      }}
    >
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          name="q"
          placeholder="Buscar achados..."
          className="h-9 w-full rounded-full border border-border bg-surface pl-9 pr-3 text-sm text-foreground outline-none ring-primary ring-offset-2 ring-offset-background transition-all placeholder:text-muted-foreground focus-visible:ring-2"
        />
      </div>
    </form>
  );
}



export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img
            src={logoAsset.url}
            alt="Thanda Store"
            width={140}
            height={82}
            className="h-10 w-auto"
          />
        </Link>

        <HeaderSearch className="hidden md:block md:w-72 lg:w-96" />

        <div className="flex items-center gap-2">
          <Link
            to="/busca"
            search={{ q: "" }}
            className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-primary md:hidden"
            aria-label="Buscar"
          >
            <Search className="size-5" />
          </Link>

          <div className="hidden items-center gap-1 sm:flex">
            {socials.map(({ name, url, Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} da Thanda Store`}
                className="inline-flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-primary"
              >
                <Icon className="size-[18px]" />
              </a>
            ))}
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border text-foreground lg:hidden"
            aria-label="Abrir menu"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>


      <div className="hidden border-t border-border lg:block">
        <div className="mx-auto flex max-w-7xl justify-center gap-5 overflow-x-auto px-4 py-2 text-xs">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/categoria/$slug"
              params={{ slug: c.slug }}
              activeProps={{ className: "text-primary" }}
              inactiveProps={{ className: "text-muted-foreground" }}
              className="whitespace-nowrap transition-colors hover:text-primary"
            >
              {c.emoji} {c.name}
            </Link>
          ))}
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 py-4 lg:hidden">
          <HeaderSearch className="mb-5" onNavigate={() => setOpen(false)} />

          <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Categorias
          </p>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to="/categoria/$slug"
                params={{ slug: c.slug }}
                onClick={() => setOpen(false)}
                className="rounded-md border border-border px-3 py-2 text-foreground"
              >
                {c.emoji} {c.name}
              </Link>
            ))}
          </div>
          <p className="mb-2 mt-5 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Siga a Thanda
          </p>
          <div className="flex flex-wrap gap-2 text-sm">
            {socials.map(({ name, handle, url, Icon }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-3 py-2 text-foreground"
              >
                <Icon className="size-4 text-primary" />
                {name} <span className="text-muted-foreground">{handle}</span>
              </a>
            ))}
          </div>
        </div>

      )}
    </header>
  );
}
