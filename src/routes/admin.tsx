import { createFileRoute, Link } from "@tanstack/react-router";
import { LoginForm } from "@/components/kick/LoginForm";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Painel do dono — KiCk Bot" }, { name: "robots", content: "noindex" }] }),
  component: Admin,
});

function Admin() {
  return (
    <section style={{ maxWidth: 460, margin: "0 auto" }}>
      <div className="eyebrow">Somente o dono</div>
      <h2>Painel do dono</h2>
      <LoginForm dono />
      <p className="mono" style={{ fontSize: 13, marginTop: 24 }}>
        <Link to="/">Voltar ao login de usuário</Link>
      </p>
    </section>
  );
}
