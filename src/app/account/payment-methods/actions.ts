"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase-server";

/** Remove one of the signed-in customer's own saved payment methods. */
export async function removePaymentMethod(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = (await supabase?.auth.getUser()) ?? { data: { user: null } };
  if (!supabase || !user?.email) return;
  // The RLS policy "payment_methods_delete_own" only allows deleting
  // rows whose customer_email matches this account.
  await supabase
    .from("payment_methods")
    .delete()
    .eq("id", id)
    .eq("customer_email", user.email);
  revalidatePath("/account/payment-methods");
}
