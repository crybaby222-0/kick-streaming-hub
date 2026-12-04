import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/kick-logo.png.asset.json";
import blot from "@/assets/blot.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Painel KiCk Bot — coloque o bot no seu grupo" },
      { name: "description", content: "Registre seu grupo de WhatsApp, escolha o KiCk V1 ou V2 e renove de graça a cada 15 dias." },
      { property: "og:title", content: "Painel KiCk Bot" },
      { property: "og:description", content: "Registre seu grupo, escolha o bot e renove de graça a cada 15 dias." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const passos = [
  { n: "1", t: "Entre com seu número", p: "Você recebe um código de 6 dígitos no WhatsApp. Sem senha e sem e-mail." },
  { n: "2", t: "Cole o link do grupo", p: "O grupo precisa ter pelo menos 10 participantes. Escolha KiCk V1, V2 ou automático." },
  { n: "3", t: "Renove de graça", p: "Cada grupo fica ativo por 15 dias. Renovar não custa nada e libera vagas de quem parou." },
];

function Index() {
  return (
    <>
      <section className="hero">
        <div>
          <img className="logo" src={logo.url} alt="KiCk Bot" width={600} height={494} fetchPriority="high" />
          <p className="big">O painel para colocar o KiCk <mark>no seu grupo</mark>.</p>
          <p className="lead">Registre o grupo, escolha o bot e acompanhe o prazo. Tudo grátis, sem pegadinha.</p>
          <div className="cta">
            <Link to="/status" className="btn">Ver status dos bots</Link>
            <Link to="/suporte" className="btn alt">Suporte</Link>
          </div>
          <div className="stats">
            <div className="stat"><b>15</b><span>dias por ciclo</span></div>
            <div className="stat"><b>10</b><span>membros mínimos</span></div>
            <div className="stat"><b>0</b><span>reais para usar</span></div>
          </div>
        </div>
        <div className="stage" aria-hidden="true">
          <img className="blot" src={blot.url} alt="" width={520} height={680} />
        </div>
      </section>
      <section>
        <div className="eyebrow">Como funciona</div>
        <h2>Três passos</h2>
        <div className="steps">
          {passos.map((s) => (
            <div className="step" key={s.n}>
              <b>{s.n}</b>
              <h3>{s.t}</h3>
              <p>{s.p}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
