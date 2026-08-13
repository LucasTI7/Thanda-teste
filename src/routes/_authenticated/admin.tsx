import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { BarChart3, Eye, MousePointerClick, Users, LogOut, RefreshCw } from "lucide-react";
import { getAdminStats, type AdminStats } from "@/lib/admin.functions";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Painel — Thanda Store" },
      {
        name: "description",
        content: "Painel administrativo com visitas, páginas e produtos mais clicados.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

const RANGES = [
  { label: "7 dias", days: 7 },
  { label: "30 dias", days: 30 },
  { label: "90 dias", days: 90 },
];

function AdminPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const fetchStats = useServerFn(getAdminStats);
  const [days, setDays] = useState(30);

  const { data, isLoading, error, refetch, isFetching } = useQuery<AdminStats>({
    queryKey: ["admin-stats", days],
    queryFn: () => fetchStats({ data: { days } }),
    retry: false,
  });

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 pb-28 lg:pb-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-semibold text-foreground md:text-4xl">
            📊 Painel Thanda
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Visitas, páginas e produtos mais clicados do site.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => void refetch()}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-2 text-xs text-foreground hover:bg-surface-2"
          >
            <RefreshCw className={`size-3.5 ${isFetching ? "animate-spin" : ""}`} />
            Atualizar
          </button>
          <button
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-2 text-xs text-muted-foreground hover:text-foreground"
          >
            <LogOut className="size-3.5" />
            Sair
          </button>
        </div>
      </div>

      <div className="mt-6 flex gap-2">
        {RANGES.map((r) => (
          <button
            key={r.days}
            onClick={() => setDays(r.days)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              days === r.days
                ? "btn-brand"
                : "border border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      {error && (
        <p className="mt-8 rounded-lg border border-border bg-surface p-4 text-sm text-muted-foreground">
          {(error as Error).message}
        </p>
      )}

      {isLoading && <p className="mt-8 text-sm text-muted-foreground">Carregando dados...</p>}

      {data && (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <StatCard
              icon={<Users className="size-4" />}
              label="Visitantes únicos"
              value={data.totals.visitors}
            />
            <StatCard
              icon={<Eye className="size-4" />}
              label="Páginas vistas"
              value={data.totals.views}
            />
            <StatCard
              icon={<MousePointerClick className="size-4" />}
              label="Cliques em produtos"
              value={data.totals.clicks}
            />
          </div>

          <Section title="Visitas por dia" icon={<BarChart3 className="size-4" />}>
            <DailyChart daily={data.daily} />
          </Section>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <RankCard
              title="🔥 Produtos mais clicados"
              empty="Nenhum clique registrado ainda."
              rows={data.topProducts.map((p) => ({ label: p.name, value: p.clicks }))}
            />
            <RankCard
              title="📄 Páginas mais acessadas"
              empty="Nenhuma visita registrada ainda."
              rows={data.topPages.map((p) => ({ label: p.path, value: p.views }))}
            />
            <RankCard
              title="🗂️ Categorias e coleções mais vistas"
              empty="Nenhuma categoria acessada ainda."
              rows={data.topCategories.map((c) => ({ label: c.label, value: c.views }))}
            />
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        {icon}
        {label}
      </div>
      <p className="mt-2 font-display text-3xl font-semibold text-foreground">
        {value.toLocaleString("pt-BR")}
      </p>
    </div>
  );
}

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-8 rounded-xl border border-border bg-card p-5">
      <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
        {icon}
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function DailyChart({ daily }: { daily: AdminStats["daily"] }) {
  const max = Math.max(1, ...daily.map((d) => d.views));
  return (
    <div className="flex h-40 items-end gap-1 overflow-x-auto">
      {daily.map((d) => (
        <div
          key={d.day}
          className="flex min-w-[8px] flex-1 flex-col items-center gap-1"
          title={`${d.day}: ${d.views} visualizações, ${d.visitors} visitantes, ${d.clicks} cliques`}
        >
          <div
            className="w-full rounded-t bg-primary/70 transition-all hover:bg-primary"
            style={{ height: `${(d.views / max) * 100}%`, minHeight: d.views > 0 ? "4px" : "2px" }}
          />
        </div>
      ))}
    </div>
  );
}

function RankCard({
  title,
  rows,
  empty,
}: {
  title: string;
  rows: { label: string; value: number }[];
  empty: string;
}) {
  const max = Math.max(1, ...rows.map((r) => r.value));
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <h2 className="font-display text-lg font-semibold text-foreground">{title}</h2>
      {rows.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">{empty}</p>
      ) : (
        <ul className="mt-4 space-y-3">
          {rows.map((r) => (
            <li key={r.label}>
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="line-clamp-1 text-foreground">{r.label}</span>
                <span className="shrink-0 font-semibold text-muted-foreground">{r.value}</span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-surface-2">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${(r.value / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
