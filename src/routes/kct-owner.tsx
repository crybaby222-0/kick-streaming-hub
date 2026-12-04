import { createFileRoute } from "@tanstack/react-router";
import { LoginForm } from "@/components/kick/LoginForm";

export const Route = createFileRoute("/kct-owner")({
  head: () => ({
    meta: [
      { title: "Painel KiCk Bot" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: OwnerPanel,
});

function OwnerPanel() {
  return (
    <section style={{ maxWidth: 460, margin: "0 auto" }}>
      <div className="eyebrow">Somente o dono</div>
      <h2>Painel do dono</h2>
      <LoginForm dono />
    </section>
  );
}
