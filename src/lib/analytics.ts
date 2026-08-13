import { supabase } from "@/integrations/supabase/client";

const SESSION_KEY = "thanda_session_id";

export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  try {
    let id = localStorage.getItem(SESSION_KEY);
    if (!id) {
      id = crypto.randomUUID().replace(/-/g, "").slice(0, 32);
      localStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return "anonymous000000";
  }
}

export async function trackPageView(path: string, title?: string) {
  if (typeof window === "undefined") return;
  const sessionId = getSessionId();
  if (!sessionId) return;

  const referrer =
    document.referrer && !document.referrer.includes(window.location.host)
      ? document.referrer.slice(0, 500)
      : null;

  await supabase.from("page_views").insert({
    path: path.slice(0, 300),
    title: (title ?? document.title).slice(0, 300),
    referrer,
    session_id: sessionId,
  });
}

export async function trackProductClick(input: {
  productId: string;
  productName: string;
  category?: string;
}) {
  if (typeof window === "undefined") return;
  const sessionId = getSessionId();
  if (!sessionId) return;

  await supabase.from("product_clicks").insert({
    product_id: input.productId.slice(0, 120),
    product_name: input.productName.slice(0, 300),
    category: input.category?.slice(0, 120) ?? null,
    session_id: sessionId,
  });
}
