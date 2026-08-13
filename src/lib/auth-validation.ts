import { z } from "zod";

export const SignUpSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(8, "Senha deve ter no mínimo 8 caracteres"),
  confirmPassword: z.string(),
  fullName: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  username: z.string().min(3, "Usuário deve ter no mínimo 3 caracteres").max(30),
  address: z.object({
    street: z.string().min(3, "Rua é obrigatória"),
    number: z.string().min(1, "Número é obrigatório"),
    complement: z.string().optional(),
    city: z.string().min(3, "Cidade é obrigatória"),
    state: z.string().length(2, "Estado deve ter 2 caracteres (ex: SP)"),
    zipCode: z.string().regex(/^\d{5}-?\d{3}$/, "CEP inválido (formato: 12345-678 ou 12345678)"),
  }),
  paymentMethod: z.enum(["credit_card", "debit_card", "pix", "bank_transfer", "none"]).optional(),
  cardData: z
    .object({
      cardholderName: z.string().min(3, "Nome do titular é obrigatório"),
      cardNumber: z.string().regex(/^\d{16}$/, "Número do cartão deve ter 16 dígitos"),
      expiryDate: z.string().regex(/^\d{2}\/\d{2}$/, "Formato: MM/YY"),
      cvv: z.string().regex(/^\d{3,4}$/, "CVV deve ter 3 ou 4 dígitos"),
    })
    .optional(),
  phone: z.string().regex(/^[\d\s\-()]+$/, "Telefone inválido"),
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: "Você deve aceitar os termos de uso",
  }),
});

export type SignUpFormData = z.infer<typeof SignUpSchema>;

export const PaymentMethodLabel: Record<string, string> = {
  credit_card: "Cartão de Crédito",
  debit_card: "Cartão de Débito",
  pix: "PIX",
  bank_transfer: "Transferência Bancária",
  none: "Nenhum (opcional)",
};

export const BrazilianStates = [
  { code: "AC", name: "Acre" },
  { code: "AL", name: "Alagoas" },
  { code: "AP", name: "Amapá" },
  { code: "AM", name: "Amazonas" },
  { code: "BA", name: "Bahia" },
  { code: "CE", name: "Ceará" },
  { code: "DF", name: "Distrito Federal" },
  { code: "ES", name: "Espírito Santo" },
  { code: "GO", name: "Goiás" },
  { code: "MA", name: "Maranhão" },
  { code: "MT", name: "Mato Grosso" },
  { code: "MS", name: "Mato Grosso do Sul" },
  { code: "MG", name: "Minas Gerais" },
  { code: "PA", name: "Pará" },
  { code: "PB", name: "Paraíba" },
  { code: "PR", name: "Paraná" },
  { code: "PE", name: "Pernambuco" },
  { code: "PI", name: "Piauí" },
  { code: "RJ", name: "Rio de Janeiro" },
  { code: "RN", name: "Rio Grande do Norte" },
  { code: "RS", name: "Rio Grande do Sul" },
  { code: "RO", name: "Rondônia" },
  { code: "RR", name: "Roraima" },
  { code: "SC", name: "Santa Catarina" },
  { code: "SP", name: "São Paulo" },
  { code: "SE", name: "Sergipe" },
  { code: "TO", name: "Tocantins" },
];
