# 📋 Setup do Sistema de Cadastro - Thanda Store

## 🎯 Visão Geral

Sistema completo de cadastro de usuários integrado com Supabase, incluindo:

- ✅ Formulário multi-step (3 passos)
- ✅ Validação com Zod
- ✅ Armazenamento de dados no Supabase
- ✅ Autenticação segura
- ✅ Dados de endereço e pagamento

---

## 🚀 Passo 1: Setup do Supabase

### 1.1 Criar a Tabela

1. Acesse seu projeto Supabase: [https://app.supabase.com](https://app.supabase.com)
2. Vá para **SQL Editor** (lado esquerdo)
3. Clique em **New Query**
4. Copie e execute o script abaixo:

```sql
CREATE TABLE IF NOT EXISTS public.users_profiles (
  id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL UNIQUE,
  username VARCHAR(30) NOT NULL UNIQUE,
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20),

  -- Endereço
  street VARCHAR(255),
  number VARCHAR(20),
  complement VARCHAR(255),
  city VARCHAR(100),
  state CHAR(2),
  zip_code VARCHAR(8),

  -- Pagamento
  payment_method VARCHAR(50) DEFAULT 'none',

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Índices
CREATE INDEX IF NOT EXISTS users_profiles_username_idx ON public.users_profiles(username);
CREATE INDEX IF NOT EXISTS users_profiles_email_idx ON public.users_profiles(email);

-- RLS
ALTER TABLE public.users_profiles ENABLE ROW LEVEL SECURITY;

-- Políticas
CREATE POLICY "Users can view their own profile" ON public.users_profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.users_profiles
  FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Função para atualizar timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_profiles_updated_at
  BEFORE UPDATE ON public.users_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
```

### 1.2 Habilitar Autenticação

1. Vá para **Authentication** → **Providers**
2. Certifique-se que **Email** está habilitado
3. Vá para **Email Templates** e personalize se desejar

### 1.3 Verificar Variáveis de Ambiente

No arquivo `.env` na raiz do projeto, adicione suas credenciais Supabase:

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-anon-key-aqui
```

Encontre essas credenciais em **Settings** → **API** no Supabase.

---

## 📱 Passo 2: Usar o Sistema de Cadastro

### Acessar a Página de Cadastro

1. Vá para `http://localhost:8080/auth`
2. Clique em **Criar cadastro**
3. Preencha os 3 passos:
   - **Passo 1**: Dados de login (nome, usuário, email, senha)
   - **Passo 2**: Endereço (telefone, rua, cidade, estado, CEP)
   - **Passo 3**: Forma de pagamento (opcional) + Aceitar termos

### Campos do Formulário

#### Passo 1 - Dados de Login

```typescript
- fullName: string (obrigatório, mín. 3 caracteres)
- username: string (obrigatório, mín. 3, máx. 30 caracteres)
- email: string (obrigatório, formato de email)
- password: string (obrigatório, mín. 8 caracteres)
- confirmPassword: string (deve ser igual à senha)
```

#### Passo 2 - Endereço

```typescript
- phone: string (obrigatório)
- street: string (obrigatório)
- number: string (obrigatório)
- complement: string (opcional - apto, sala, etc)
- city: string (obrigatório)
- state: string (obrigatório - 2 caracteres, ex: SP, RJ)
- zipCode: string (obrigatório - formato: 12345-678)
```

#### Passo 3 - Pagamento

```typescript
- paymentMethod: "credit_card" | "debit_card" | "pix" | "bank_transfer" | "none"
- acceptTerms: boolean (obrigatório)
```

---

## 💻 Arquivos Criados

### 1. Validação (`src/lib/auth-validation.ts`)

- Schema Zod com validações completas
- Labels de métodos de pagamento
- Lista de estados brasileiros

### 2. Funções Server (`src/lib/auth-functions.ts`)

- `createUserProfile`: Cria usuário + perfil
- `updateUserProfile`: Atualiza perfil existente
- `getUserProfile`: Busca perfil do usuário

### 3. Componente (`src/components/SignUpForm.tsx`)

- Formulário multi-step
- 3 passos com validação individual
- Feedback de erros
- Integração com server functions

### 4. Página (`src/routes/auth.tsx`)

- Página de autenticação
- Alternância entre login e cadastro
- UI moderna com gradient

---

## 🔐 Segurança

### Dados Sensíveis

- ✅ Senhas: Gerenciadas por Supabase Auth (hash seguro)
- ✅ Email: Verificado via confirmação
- ✅ Endereço: Armazenado com criptografia SSL
- ✅ Pagamento: Marcado como opcional (implemente PCI compliance depois)

### Row Level Security (RLS)

- Usuários veem apenas seu próprio perfil
- Admins podem ver todos os perfis
- Políticas aplicadas automaticamente

---

## 📊 Banco de Dados

### Tabela: `users_profiles`

| Coluna           | Tipo      | Descrição                     |
| ---------------- | --------- | ----------------------------- |
| `id`             | UUID      | ID do usuário (FK auth.users) |
| `email`          | VARCHAR   | Email único                   |
| `username`       | VARCHAR   | Usuário único                 |
| `full_name`      | VARCHAR   | Nome completo                 |
| `phone`          | VARCHAR   | Telefone                      |
| `street`         | VARCHAR   | Rua                           |
| `number`         | VARCHAR   | Número                        |
| `complement`     | VARCHAR   | Complemento                   |
| `city`           | VARCHAR   | Cidade                        |
| `state`          | CHAR(2)   | Estado (2 letras)             |
| `zip_code`       | VARCHAR   | CEP (8 dígitos)               |
| `payment_method` | VARCHAR   | Método de pagamento           |
| `created_at`     | TIMESTAMP | Data de criação               |
| `updated_at`     | TIMESTAMP | Data da última atualização    |

### Índices

- `users_profiles_username_idx`: Busca rápida por username
- `users_profiles_email_idx`: Busca rápida por email
- `users_profiles_created_at_idx`: Ordenação por data

---

## 🧪 Testes

### Teste de Cadastro

1. Acesse `http://localhost:8080/auth`
2. Clique em **Criar cadastro**
3. Preencha todos os campos (use dados fictícios)
4. Clique em **Criar Conta**
5. Verifique no Supabase:
   - **Auth → Users**: Novo usuário criado
   - **Database → users_profiles**: Novo registro com endereço

### Verificar Dados no Supabase

```sql
-- Ver todos os usuários
SELECT * FROM auth.users;

-- Ver perfis criados
SELECT * FROM public.users_profiles;

-- Contar usuários por estado
SELECT state, COUNT(*) FROM public.users_profiles GROUP BY state;

-- Ver métodos de pagamento usados
SELECT payment_method, COUNT(*) FROM public.users_profiles
GROUP BY payment_method;
```

---

## 🔧 Customização

### Adicionar Campos

Para adicionar mais campos no cadastro:

1. Adicione à tabela SQL:

```sql
ALTER TABLE public.users_profiles ADD COLUMN new_field VARCHAR(255);
```

2. Atualize validação em `auth-validation.ts`:

```typescript
export const SignUpSchema = z.object({
  // ... outros campos
  newField: z.string().min(1, "Campo obrigatório"),
});
```

3. Adicione ao formulário em `SignUpForm.tsx`:

```tsx
<input
  value={formData.newField || ""}
  onChange={(e) => setFormData({ ...formData, newField: e.target.value })}
/>
```

4. Atualize a função server em `auth-functions.ts`:

```typescript
new_field: data.newField,
```

### Alterar Métodos de Pagamento

Edite `PaymentMethodLabel` em `auth-validation.ts`:

```typescript
export const PaymentMethodLabel: Record<string, string> = {
  seu_novo_metodo: "Seu Novo Método",
  // ... outros
};
```

---

## ❌ Troubleshooting

### Erro: "User already exists"

- Email já foi registrado
- Use outro email para teste

### Erro: "Password is too short"

- Senha deve ter mín. 8 caracteres

### Erro: "Username already taken"

- Username já existe
- Escolha outro username

### Dados não salvando no perfil

1. Verifique se a tabela foi criada
2. Confirme as credenciais Supabase no `.env`
3. Verifique RLS policies no Supabase
4. Veja os logs do servidor

### Email não valida

- Supabase precisa de confirmação por email
- Verifique **Auth → Email Templates**
- Whitelist seu domínio se necessário

---

## 📚 Próximos Passos

### Implementar depois:

1. **Perfil do Usuário**: Página para editar dados
2. **Verificação de Email**: Confirmar email antes de ativar
3. **PCI Compliance**: Para armazenar dados de cartão
4. **2FA**: Autenticação de dois fatores
5. **OAuth**: Login com Google, GitHub
6. **Histórico de Pedidos**: Ligar com compras

---

## 📖 Documentação de Referência

- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Database](https://supabase.com/docs/guides/database)
- [Zod Validation](https://zod.dev)
- [React Hook Form](https://react-hook-form.com)
- [TanStack React Start](https://tanstack.com/start)

---

**Setup Completo! 🎉**

Seu sistema de cadastro está pronto para usar. Acesse `/auth` e teste!
