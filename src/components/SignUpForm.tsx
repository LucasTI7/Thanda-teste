import { useState, type FormEvent } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import {
  SignUpSchema,
  BrazilianStates,
  PaymentMethodLabel,
  type SignUpFormData,
} from "@/lib/auth-validation";
import { createUserProfile } from "@/lib/auth-functions";

interface SignUpFormProps {
  onBackToLogin: () => void;
}

export function SignUpForm({ onBackToLogin }: SignUpFormProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [formData, setFormData] = useState<Partial<SignUpFormData>>({
    paymentMethod: "none",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof SignUpFormData, string>>>({});

  const createProfile = useServerFn(createUserProfile);

  const validateStep = (stepNum: number): boolean => {
    setErrors({});
    const newErrors: typeof errors = {};

    if (stepNum === 1) {
      if (!formData.email) newErrors.email = "E-mail é obrigatório";
      else if (!formData.email.includes("@")) newErrors.email = "E-mail inválido";

      if (!formData.password) newErrors.password = "Senha é obrigatória";
      else if (formData.password.length < 8)
        newErrors.password = "Senha deve ter no mínimo 8 caracteres";

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Senhas não conferem";
      }

      if (!formData.username) newErrors.username = "Usuário é obrigatório";
      else if (formData.username.length < 3)
        newErrors.username = "Usuário deve ter no mínimo 3 caracteres";

      if (!formData.fullName) newErrors.fullName = "Nome completo é obrigatório";
    }

    if (stepNum === 2) {
      if (!formData.phone) newErrors.phone = "Telefone é obrigatório";

      if (!formData.address?.street) {
        newErrors.address = "Rua é obrigatória";
      }
      if (!formData.address?.number) {
        newErrors.address = "Número é obrigatório";
      }
      if (!formData.address?.city) {
        newErrors.address = "Cidade é obrigatória";
      }
      if (!formData.address?.state) {
        newErrors.address = "Estado é obrigatório";
      }
      if (!formData.address?.zipCode) {
        newErrors.address = "CEP é obrigatório";
      }
    }

    if (stepNum === 3) {
      if (!formData.acceptTerms) {
        newErrors.acceptTerms = "Você deve aceitar os termos de uso";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (step < 3) {
      if (validateStep(step)) {
        setStep((s) => (s + 1) as 1 | 2 | 3);
      }
      return;
    }

    if (!validateStep(3)) return;

    setLoading(true);
    try {
      const result = await createProfile(formData as SignUpFormData);

      if (result.success) {
        setMessage({ type: "success", text: result.message || "Cadastro realizado!" });
        setTimeout(() => {
          onBackToLogin();
        }, 2000);
      } else {
        setMessage({ type: "error", text: result.error || "Erro ao criar conta" });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Erro desconhecido",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Step 1: Dados de Login */}
      {step >= 1 && (
        <fieldset disabled={step > 1} className="space-y-4 opacity-100 disabled:opacity-60">
          <legend className="mb-4 text-sm font-semibold text-foreground">
            Passo 1: Dados de Login
          </legend>

          <div>
            <label htmlFor="fullName" className="text-xs font-medium text-muted-foreground">
              Nome Completo *
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="João Silva"
              value={formData.fullName || ""}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            {errors.fullName && <p className="mt-1 text-xs text-destructive">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="username" className="text-xs font-medium text-muted-foreground">
              Usuário *
            </label>
            <input
              id="username"
              type="text"
              placeholder="joaosilva"
              value={formData.username || ""}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            {errors.username && <p className="mt-1 text-xs text-destructive">{errors.username}</p>}
          </div>

          <div>
            <label htmlFor="email" className="text-xs font-medium text-muted-foreground">
              E-mail *
            </label>
            <input
              id="email"
              type="email"
              placeholder="joao@email.com"
              value={formData.email || ""}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className="text-xs font-medium text-muted-foreground">
              Senha *
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                minLength={8}
                value={formData.password || ""}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 pr-10 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-destructive">{errors.password}</p>}
            <p className="mt-1 text-xs text-muted-foreground">Mínimo 8 caracteres</p>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="text-xs font-medium text-muted-foreground">
              Confirmar Senha *
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirm ? "text" : "password"}
                placeholder="••••••••"
                minLength={8}
                value={formData.confirmPassword || ""}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 pr-10 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-destructive">{errors.confirmPassword}</p>
            )}
          </div>
        </fieldset>
      )}

      {/* Step 2: Endereço */}
      {step >= 2 && (
        <fieldset
          disabled={step > 2}
          className="space-y-4 rounded-lg border border-border bg-surface/50 p-4 opacity-100 disabled:opacity-60"
        >
          <legend className="mb-4 text-sm font-semibold text-foreground">Passo 2: Endereço</legend>

          <div>
            <label htmlFor="phone" className="text-xs font-medium text-muted-foreground">
              Telefone *
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="(11) 98765-4321"
              value={formData.phone || ""}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="street" className="text-xs font-medium text-muted-foreground">
                Rua *
              </label>
              <input
                id="street"
                type="text"
                placeholder="Av. Paulista"
                value={formData.address?.street || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    address: { ...formData.address, street: e.target.value },
                  })
                }
                className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
            <div>
              <label htmlFor="number" className="text-xs font-medium text-muted-foreground">
                Número *
              </label>
              <input
                id="number"
                type="text"
                placeholder="1000"
                value={formData.address?.number || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    address: { ...formData.address, number: e.target.value },
                  })
                }
                className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
          </div>

          <div>
            <label htmlFor="complement" className="text-xs font-medium text-muted-foreground">
              Complemento (Apto, sala, etc)
            </label>
            <input
              id="complement"
              type="text"
              placeholder="Apto 1000"
              value={formData.address?.complement || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  address: { ...formData.address, complement: e.target.value },
                })
              }
              className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="zipCode" className="text-xs font-medium text-muted-foreground">
                CEP *
              </label>
              <input
                id="zipCode"
                type="text"
                placeholder="01311-100"
                value={formData.address?.zipCode || ""}
                onChange={(e) => {
                  let value = e.target.value.replace(/\D/g, "");
                  if (value.length > 5) {
                    value = value.slice(0, 5) + "-" + value.slice(5, 8);
                  }
                  setFormData({
                    ...formData,
                    address: { ...formData.address, zipCode: value },
                  });
                }}
                className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
            <div>
              <label htmlFor="city" className="text-xs font-medium text-muted-foreground">
                Cidade *
              </label>
              <input
                id="city"
                type="text"
                placeholder="São Paulo"
                value={formData.address?.city || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    address: { ...formData.address, city: e.target.value },
                  })
                }
                className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
          </div>

          <div>
            <label htmlFor="state" className="text-xs font-medium text-muted-foreground">
              Estado *
            </label>
            <select
              id="state"
              value={formData.address?.state || ""}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  address: { ...formData.address, state: e.target.value },
                })
              }
              className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <option value="">Selecione um estado</option>
              {BrazilianStates.map((state) => (
                <option key={state.code} value={state.code}>
                  {state.name} ({state.code})
                </option>
              ))}
            </select>
          </div>

          {errors.address && <p className="text-xs text-destructive">{errors.address}</p>}
        </fieldset>
      )}

      {/* Step 3: Pagamento e Termos */}
      {step >= 3 && (
        <fieldset className="space-y-4 rounded-lg border border-border bg-surface/50 p-4">
          <legend className="mb-4 text-sm font-semibold text-foreground">
            Passo 3: Forma de Pagamento
          </legend>

          <div>
            <label htmlFor="paymentMethod" className="text-xs font-medium text-muted-foreground">
              Método de Pagamento (Opcional)
            </label>
            <select
              id="paymentMethod"
              value={formData.paymentMethod || "none"}
              onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value as any })}
              className="mt-1 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {Object.entries(PaymentMethodLabel).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
            <p className="text-xs text-amber-700 dark:text-amber-200">
              💳 Nota: Informações de cartão são criptografadas e armazenadas com segurança máxima.
              Você pode atualizar isso depois em sua conta.
            </p>
          </div>

          <div className="flex items-start gap-2">
            <input
              id="acceptTerms"
              type="checkbox"
              checked={formData.acceptTerms || false}
              onChange={(e) => setFormData({ ...formData, acceptTerms: e.target.checked })}
              className="mt-1 rounded border-border"
            />
            <label htmlFor="acceptTerms" className="text-xs text-muted-foreground">
              Aceito os{" "}
              <a href="/termos" className="text-primary hover:underline">
                termos de uso
              </a>{" "}
              e a{" "}
              <a href="/privacidade" className="text-primary hover:underline">
                política de privacidade
              </a>{" "}
              *
            </label>
          </div>
          {errors.acceptTerms && <p className="text-xs text-destructive">{errors.acceptTerms}</p>}
        </fieldset>
      )}

      {/* Mensagens */}
      {message && (
        <div
          className={`rounded-lg px-4 py-3 text-sm ${
            message.type === "error"
              ? "border border-destructive/50 bg-destructive/10 text-destructive"
              : "border border-green-500/50 bg-green-500/10 text-green-700 dark:text-green-400"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Botões */}
      <div className="flex gap-3 pt-4">
        {step > 1 && (
          <button
            type="button"
            onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
            disabled={loading}
            className="flex-1 rounded-full border border-border px-4 py-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground transition-colors hover:bg-surface disabled:opacity-60"
          >
            Voltar
          </button>
        )}
        {step < 3 && (
          <button
            type="submit"
            disabled={loading}
            className="flex-1 btn-brand rounded-full px-4 py-3 text-sm font-semibold uppercase tracking-widest disabled:opacity-60"
          >
            Próximo
          </button>
        )}
        {step === 3 && (
          <button
            type="submit"
            disabled={loading}
            className="flex-1 btn-brand rounded-full px-4 py-3 text-sm font-semibold uppercase tracking-widest disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="size-4 animate-spin" />}
            {loading ? "Criando conta..." : "Criar Conta"}
          </button>
        )}
      </div>

      {/* Links */}
      <p className="text-center text-xs text-muted-foreground">
        Já tem conta?{" "}
        <button type="button" onClick={onBackToLogin} className="text-primary hover:underline">
          Faça login
        </button>
      </p>
    </form>
  );
}
