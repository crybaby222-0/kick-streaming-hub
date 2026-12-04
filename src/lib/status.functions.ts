import { createServerFn } from "@tanstack/react-start";
import { botOnline } from "./status.server";

export type BotStatusPublico = {
  nome: string;
  tipo: "grupo" | "verify";
  online: boolean;
  pausado: boolean;
  grupos: number;
  capacidade: number;
  ultimaBatida: string | null;
};

// Público: nunca devolve número de telefone nem segredos.
export const getStatusPublico = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: bots, error } = await supabaseAdmin
    .from("bots")
    .select("id, nome, tipo, pausado, capacidade, ultima_batida")
    .order("nome");
  if (error) {
    console.error("status: erro ao ler bots", error.message);
    return { bots: [] as BotStatusPublico[], erro: "Status indisponível agora." };
  }
  const { data: ativos } = await supabaseAdmin
    .from("grupos")
    .select("bot_id")
    .in("status", ["active", "suspended", "pending", "joining"]);
  const contagem = new Map<string, number>();
  for (const g of ativos ?? []) if (g.bot_id) contagem.set(g.bot_id, (contagem.get(g.bot_id) ?? 0) + 1);
  const lista: BotStatusPublico[] = (bots ?? []).map((b) => ({
    nome: b.nome,
    tipo: b.tipo === "verify" ? "verify" : "grupo",
    online: botOnline(b.ultima_batida),
    pausado: b.pausado,
    grupos: contagem.get(b.id) ?? 0,
    capacidade: b.capacidade,
    ultimaBatida: b.ultima_batida,
  }));
  return { bots: lista, erro: null as string | null };
});
