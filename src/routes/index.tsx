import { createFileRoute } from "@tanstack/react-router";
import { LoginForm } from "@/components/kick/LoginForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Entrar — Painel KiCk Bot" },
      { name: "description", content: "Entre no painel do KiCk Bot com seu número de WhatsApp." },
    ],
  }),
  component: Entrar,
});

function Entrar() {
  return (
    <section style={{ maxWidth: 460, margin: "0 auto" }}>
      <div className="eyebrow">Painel</div>
      <h2>Entrar</h2>
      <LoginForm dono={false} />
    </section>
  );
}
