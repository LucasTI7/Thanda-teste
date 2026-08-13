import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type AdminStats = {
  totals: { views: number; visitors: number; clicks: number };
  daily: { day: string; views: number; visitors: number; clicks: number }[];
  topPages: { path: string; views: number }[];
  topProducts: { productId: string; name: string; clicks: number }[];
  topCategories: { label: string; views: number }[];
};

function dayKey(iso: string) {
  return iso.slice(0, 10);
}

export const getAdminStats = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { days?: number } | undefined) => ({
    days: Math.min(Math.max(input?.days ?? 30, 1), 90),
  }))
  .handler(async ({ data, context }): Promise<AdminStats> => {
    const { supabase, userId } = context;

    const { data: isAdmin, error: roleError } = await supabase.rpc("has_role", {
      _user_id: userId,
      _role: "admin",
    });
    if (roleError) throw new Error("Não foi possível verificar suas permissões.");
    if (!isAdmin) throw new Error("Acesso restrito a administradores.");

    const since = new Date(Date.now() - data.days * 24 * 60 * 60 * 1000).toISOString();

    const [viewsRes, clicksRes] = await Promise.all([
      supabase
        .from("page_views")
        .select("path, session_id, created_at")
        .gte("created_at", since)
        .order("created_at", { ascending: false })
        .limit(20000),
      supabase
        .from("product_clicks")
        .select("product_id, product_name, category, session_id, created_at")
        .gte("created_at", since)
        .order("created_at", { ascending: false })
        .limit(20000),
    ]);

    if (viewsRes.error) throw new Error(viewsRes.error.message);
    if (clicksRes.error) throw new Error(clicksRes.error.message);

    const views = viewsRes.data ?? [];
    const clicks = clicksRes.data ?? [];

    const dayMap = new Map<string, { views: number; clicks: number; sessions: Set<string> }>();
    for (let i = data.days - 1; i >= 0; i--) {
      const key = new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
      dayMap.set(key, { views: 0, clicks: 0, sessions: new Set() });
    }

    const pathMap = new Map<string, number>();
    const categoryMap = new Map<string, number>();
    const visitors = new Set<string>();
    for (const v of views) {
      visitors.add(v.session_id);
      const bucket = dayMap.get(dayKey(v.created_at));
      if (bucket) {
        bucket.views += 1;
        bucket.sessions.add(v.session_id);
      }
      pathMap.set(v.path, (pathMap.get(v.path) ?? 0) + 1);

      const section = /^\/(categoria|colecao)\/([^/]+)/.exec(v.path);
      if (section) {
        const label = `${section[1] === "categoria" ? "Categoria" : "Coleção"}: ${section[2]}`;
        categoryMap.set(label, (categoryMap.get(label) ?? 0) + 1);
      }
    }

    const productMap = new Map<string, { name: string; clicks: number }>();
    for (const c of clicks) {
      const bucket = dayMap.get(dayKey(c.created_at));
      if (bucket) bucket.clicks += 1;
      const current = productMap.get(c.product_id);
      productMap.set(c.product_id, {
        name: c.product_name,
        clicks: (current?.clicks ?? 0) + 1,
      });
    }

    return {
      totals: { views: views.length, visitors: visitors.size, clicks: clicks.length },
      daily: [...dayMap.entries()].map(([day, v]) => ({
        day,
        views: v.views,
        clicks: v.clicks,
        visitors: v.sessions.size,
      })),
      topPages: [...pathMap.entries()]
        .map(([path, v]) => ({ path, views: v }))
        .sort((a, b) => b.views - a.views)
        .slice(0, 12),
      topProducts: [...productMap.entries()]
        .map(([productId, v]) => ({ productId, name: v.name, clicks: v.clicks }))
        .sort((a, b) => b.clicks - a.clicks)
        .slice(0, 12),
      topCategories: [...categoryMap.entries()]
        .map(([label, v]) => ({ label, views: v }))
        .sort((a, b) => b.views - a.views)
        .slice(0, 10),
    };
  });
