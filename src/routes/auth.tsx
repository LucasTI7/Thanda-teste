import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { SignUpForm } from "@/components/SignUpForm";

export const Route = createFileRoute("/auth")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Entrar — Painel Thanda Store" },
      {
        name: "description",
        content: "Acesso restrito ao painel administrativo da Thanda Store.",
      },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (error) {
      setMessage("E-mail ou senha inválidos.");
      return;
    }
    navigate({ to: "/admin", replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-linear-to-br from-background via-background to-surface px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="font-display text-4xl font-semibold text-foreground">Thanda Store</h1>
          <p className="mt-2 text-sm text-muted-foreground">Painel de Administração</p>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-lg">
          {mode === "login" ? (
            <>
              <h2 className="mb-6 text-2xl font-semibold text-foreground">Entrar na conta</h2>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="email" className="text-xs font-medium text-muted-foreground">
                    E-mail
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="seu@email.com"
                    maxLength={255}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <div>
                  <label htmlFor="password" className="text-xs font-medium text-muted-foreground">
                    Senha
                  </label>
                  <input
                    id="password"
                    type="password"
                    required
                    placeholder="••••••••"
                    minLength={6}
                    maxLength={72}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                {message && <p className="rounded-lg bg-destructive/10 px-4 py-2 text-sm text-destructive">{message}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-brand w-full rounded-lg py-3 text-sm font-semibold uppercase tracking-widest transition-all disabled:opacity-60"
                >
                  {loading ? "Conectando..." : "Entrar"}
                </button>
              </form>

              <div className="mt-6 border-t border-border pt-6">
                <p className="text-center text-sm text-muted-foreground">
                  Não tem conta?{" "}
                  <button
                    onClick={() => setMode("signup")}
                    className="font-semibold text-primary hover:underline"
                  >
                    Criar cadastro
                  </button>
                </p>
              </div>
            </>
          ) : (
            <>
              <h2 className="mb-6 text-2xl font-semibold text-foreground">Criar nova conta</h2>
              <SignUpForm onBackToLogin={() => setMode("login")} />
            </>
          )}
        </div>

        {/* Footer Info */}
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Área restrita para administradores da Thanda Store
        </p>
      </div>
    </div>
  );
}
            </>
          )}
        </div>

        {/* Footer Info */}
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Área restrita para administradores da Thanda Store
        </p>
      </div>
    </div>
  );
}
      </form>

      <button
        type="button"
        onClick={() => {
          setMode(mode === "login" ? "signup" : "login");
          setMessage(null);
        }}
        className="mt-6 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        {mode === "login" ? "Ainda não tenho acesso — criar conta" : "Já tenho conta — entrar"}
      </button>
    </div>
  );
}
