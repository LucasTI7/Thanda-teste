import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export function MobileAchadosBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/90 px-4 py-3 backdrop-blur-xl lg:hidden">
      <Link
        to="/achados"
        className="btn-brand flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-widest"
      >
        <Sparkles className="size-4" />
        Ver achados da semana
      </Link>
    </div>
  );
}
