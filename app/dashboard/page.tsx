import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import LogoutButton from "../logout-button";

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/");
  }

  return (
    <main className="container py-5">
      <h1>Agente Secreto</h1>
      <p>Sesión iniciada.</p>
      <LogoutButton />
    </main>
  );
}