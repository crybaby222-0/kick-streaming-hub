import { createFileRoute, type ErrorComponentProps } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getStatusPublico } from "@/lib/status.functions";

const statusQuery = queryOptions({
  queryKey: ["status-publico"],
  queryFn: () => getStatusPublico(),
  refetchInterval: 30_000,
});

export const Route = createFileRoute("/status")({
  head: () => ({
    meta: [
      { title: "Status dos bots — Painel KiCk" },
      { name: "description", content: "Veja se o KiCk V1, o KiCk V2 e o Kick Verify System estão online e quantas vagas restam." },
      { property: "og:title", content: "Status dos bots KiCk" },
      { property: "og:description", content: "Online, offline e lotação de cada bot KiCk." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(statusQuery),
  component: StatusPage,
  errorComponent: (_props: ErrorComponentProps) => (
    <section><h2>Status</h2><p>Não deu para carregar o status. Tente de novo em alguns minutos.</p></section>
  ),
  notFoundComponent: () => <section><h2>Não encontrado</h2></section>,
});

function StatusPage() {
  const { data } = useSuspenseQuery(statusQuery);
  return (
    <section>
      <div className="eyebrow">Atualiza a cada 30 s</div>
      <h2>Status dos bots</h2>
      {data.erro && <p>{data.erro}</p>}
      {!data.erro && data.bots.length === 0 && (
        <p className="mono" style={{ color: "var(--mute)" }}>Nenhum bot conectado ao painel ainda.</p>
      )}
      <div className="grid">
        {data.bots.map((b) => (
          <div className="card" key={b.nome}>
            <h3>{b.nome}</h3>
            <div className="ex" style={{ marginTop: 0 }}>
              <span className="pill">{b.online ? "online" : "offline"}</span>
              {b.pausado && <span className="pill">pausado</span>}
              <span className="pill">{b.tipo === "verify" ? "verificação" : "grupos"}</span>
            </div>
            {b.tipo === "grupo" && <div className="k">{b.grupos}/{b.capacidade}</div>}
            <p className="mono" style={{ fontSize: 13, color: "var(--mute)" }}>
              Última batida: {b.ultimaBatida ? new Date(b.ultimaBatida).toLocaleString("pt-BR") : "nunca"}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
