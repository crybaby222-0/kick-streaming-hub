import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/suporte")({
  head: () => ({
    meta: [
      { title: "Suporte — Painel KiCk" },
      { name: "description", content: "Fale com o dono do KiCk Bot pelo WhatsApp ou e-mail. Perdeu o número? A troca é feita pelo suporte." },
      { property: "og:title", content: "Suporte do KiCk Bot" },
      { property: "og:description", content: "WhatsApp e e-mail de contato do KiCk Bot." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Suporte,
});

function Suporte() {
  return (
    <section>
      <div className="eyebrow">Fale com a gente</div>
      <h2>Suporte</h2>
      <div className="contact">
        <div className="ct">
          <h3>WhatsApp</h3>
          <div className="val">+1 (709) 985-2548</div>
          <div className="row"><a className="btn" href="https://wa.me/17099852548">Chamar no WhatsApp</a></div>
        </div>
        <div className="ct">
          <h3>E-mail</h3>
          <div className="val">kickbotteam1000000000@gmail.com</div>
          <div className="row"><a className="btn alt" href="mailto:kickbotteam1000000000@gmail.com">Mandar e-mail</a></div>
        </div>
      </div>
      <div className="faq">
        <details><summary>Perdi o acesso ao meu número</summary><p>Só o dono pode trocar o número da sua conta. Chame no WhatsApp ou mande e-mail.</p></details>
        <details><summary>Preciso pagar alguma coisa?</summary><p>Não. Tudo é grátis, inclusive a renovação a cada 15 dias.</p></details>
      </div>
    </section>
  );
}
