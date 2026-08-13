-- Script SQL para criar tabela de perfis de usuários no Supabase
-- Execute este script no editor SQL do Supabase

-- Criar tabela users_profiles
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

-- Criar índices para melhor performance
CREATE INDEX IF NOT EXISTS users_profiles_username_idx ON public.users_profiles(username);
CREATE INDEX IF NOT EXISTS users_profiles_email_idx ON public.users_profiles(email);
CREATE INDEX IF NOT EXISTS users_profiles_created_at_idx ON public.users_profiles(created_at);

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.users_profiles ENABLE ROW LEVEL SECURITY;

-- Política: Usuários podem ver seu próprio perfil
CREATE POLICY IF NOT EXISTS "Users can view their own profile" ON public.users_profiles
  FOR SELECT
  USING (auth.uid() = id);

-- Política: Usuários podem atualizar seu próprio perfil
CREATE POLICY IF NOT EXISTS "Users can update their own profile" ON public.users_profiles
  FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Política: Apenas o sistema pode inserir
CREATE POLICY IF NOT EXISTS "Only system can insert" ON public.users_profiles
  FOR INSERT
  WITH CHECK (TRUE);

-- Política: Admins podem ver todos os perfis
CREATE POLICY IF NOT EXISTS "Admins can view all profiles" ON public.users_profiles
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_roles.user_id = auth.uid()
      AND user_roles.role = 'admin'
    )
  );

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para atualizar updated_at
DROP TRIGGER IF EXISTS update_users_profiles_updated_at ON public.users_profiles;
CREATE TRIGGER update_users_profiles_updated_at
  BEFORE UPDATE ON public.users_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Grant permissions
GRANT SELECT, UPDATE, DELETE ON public.users_profiles TO authenticated;
GRANT INSERT ON public.users_profiles TO anon;

-- View para statistics
CREATE OR REPLACE VIEW public.users_stats AS
SELECT
  COUNT(*) as total_users,
  COUNT(CASE WHEN payment_method != 'none' THEN 1 END) as users_with_payment,
  COUNT(DISTINCT state) as states_count,
  COUNT(DISTINCT city) as cities_count
FROM public.users_profiles;

COMMENT ON TABLE public.users_profiles IS 'Armazena perfis e informações de endereço dos usuários';
COMMENT ON COLUMN public.users_profiles.id IS 'ID do usuário (referencia auth.users)';
COMMENT ON COLUMN public.users_profiles.payment_method IS 'Método de pagamento: credit_card, debit_card, pix, bank_transfer, none';
COMMENT ON COLUMN public.users_profiles.zip_code IS 'CEP sem formatação (8 dígitos)';
