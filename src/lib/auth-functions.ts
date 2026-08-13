import { useServerFn } from "@tanstack/react-start";
import { getEvent } from "vinxi/http";
import { supabase } from "@/integrations/supabase/client";
import type { SignUpFormData } from "@/lib/auth-validation";

/**
 * Função server-side para criar novo usuário com perfil
 * Armazena dados de endereço e pagamento de forma segura no Supabase
 */
export const createUserProfile = useServerFn({ method: "POST" }, async (data: SignUpFormData) => {
  try {
    // 1. Criar usuário no Auth do Supabase
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email.toLowerCase().trim(),
      password: data.password,
      options: {
        data: {
          username: data.username,
          full_name: data.fullName,
        },
      },
    });

    if (authError || !authData.user) {
      return {
        success: false,
        error: authError?.message || "Erro ao criar conta",
      };
    }

    const userId = authData.user.id;

    // 2. Criar perfil do usuário na tabela users_profiles
    const { error: profileError } = await supabase.from("users_profiles").insert({
      id: userId,
      email: data.email.toLowerCase().trim(),
      username: data.username,
      full_name: data.fullName,
      phone: data.phone,
      street: data.address.street,
      number: data.address.number,
      complement: data.address.complement || null,
      city: data.address.city,
      state: data.address.state,
      zip_code: data.address.zipCode.replace("-", ""),
      payment_method: data.paymentMethod || "none",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    if (profileError) {
      // Se falhar ao criar perfil, deletar o user criado
      await supabase.auth.admin.deleteUser(userId);
      return {
        success: false,
        error: "Erro ao criar perfil do usuário: " + profileError.message,
      };
    }

    return {
      success: true,
      message: "Conta criada com sucesso! Verifique seu e-mail para confirmar.",
      userId,
    };
  } catch (error) {
    console.error("Erro ao criar usuário:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
    };
  }
});

/**
 * Função para atualizar perfil do usuário (logado)
 */
export const updateUserProfile = useServerFn(
  { method: "POST" },
  async (data: Partial<SignUpFormData> & { userId: string }) => {
    try {
      const { userId, ...profileData } = data;

      const updateData: Record<string, any> = {
        updated_at: new Date().toISOString(),
      };

      if (profileData.fullName) updateData.full_name = profileData.fullName;
      if (profileData.username) updateData.username = profileData.username;
      if (profileData.phone) updateData.phone = profileData.phone;
      if (profileData.address) {
        updateData.street = profileData.address.street;
        updateData.number = profileData.address.number;
        updateData.complement = profileData.address.complement || null;
        updateData.city = profileData.address.city;
        updateData.state = profileData.address.state;
        updateData.zip_code = profileData.address.zipCode.replace("-", "");
      }
      if (profileData.paymentMethod) updateData.payment_method = profileData.paymentMethod;

      const { error } = await supabase.from("users_profiles").update(updateData).eq("id", userId);

      if (error) {
        return {
          success: false,
          error: "Erro ao atualizar perfil: " + error.message,
        };
      }

      return {
        success: true,
        message: "Perfil atualizado com sucesso!",
      };
    } catch (error) {
      console.error("Erro ao atualizar perfil:", error);
      return {
        success: false,
        error: error instanceof Error ? error.message : "Erro desconhecido",
      };
    }
  },
);

/**
 * Função para buscar perfil do usuário
 */
export const getUserProfile = useServerFn({ method: "POST" }, async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from("users_profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) {
      return {
        success: false,
        error: "Perfil não encontrado",
      };
    }

    return {
      success: true,
      profile: data,
    };
  } catch (error) {
    console.error("Erro ao buscar perfil:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
    };
  }
});
