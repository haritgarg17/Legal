import "server-only";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";

export type AdminRole = "super_admin" | "admin" | "researcher";

export interface AdminAccountRecord {
  id: string;
  user_id: string;
  email: string;
  display_name: string;
  role: AdminRole;
  is_active: boolean;
  last_login_at: string | null;
}

export interface VerifiedAdminContext {
  userId: string;
  email: string;
  adminAccount: AdminAccountRecord;
}

export async function getVerifiedAdminContext(): Promise<VerifiedAdminContext | null> {
  const serverSupabase = await createServerSupabaseClient();
  const adminSupabase = createAdminSupabaseClient();

  if (!serverSupabase || !adminSupabase) {
    return null;
  }

  const {
    data: { user },
    error: authError,
  } = await serverSupabase.auth.getUser();

  if (authError || !user) {
    return null;
  }

  const { data: adminAccount, error: dbError } = await adminSupabase
    .from("admin_accounts")
    .select("id, user_id, email, display_name, role, is_active, last_login_at")
    .eq("user_id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  if (dbError || !adminAccount) {
    return null;
  }

  return {
    userId: user.id,
    email: user.email || adminAccount.email,
    adminAccount: adminAccount as AdminAccountRecord,
  };
}

export function canWriteAdmin(role: AdminRole): boolean {
  return role === "super_admin" || role === "admin";
}
