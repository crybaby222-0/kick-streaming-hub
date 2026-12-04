import { useState } from "react";

export function LoginForm({ dono }: { dono: boolean }) {
  const [numero, setNumero] = useState("");
  const [aviso, setAviso] = useState<string | null>(null);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setAviso("O envio do código pelo WhatsApp liga quando o Kick Verify System for conectado (Etapas 2 e 3).");
      }}
    >
      <label className="field" style={{ display: "block" }}>
        <span className="mono" style={{ fontSize: 13 }}>Número do WhatsApp (com DDI)</span>
        <input
          className="field"
          inputMode="tel"
          placeholder="+55 11 91234-5678"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
          required
          style={{ width: "100%", padding: "12px 14px", marginTop: 6, border: "2px solid var(--fg)", background: "var(--bg)", color: "var(--fg)" }}
        />
      </label>
      {dono && (
        <p className="mono" style={{ fontSize: 13, color: "var(--mute)" }}>Depois do código, o dono confirma com o app autenticador (TOTP).</p>
      )}
      <button className="btn" type="submit" style={{ marginTop: 16 }}>Receber código</button>
      {aviso && <p className="mono" style={{ fontSize: 13, marginTop: 12 }}>{aviso}</p>}
    </form>
  );
}
