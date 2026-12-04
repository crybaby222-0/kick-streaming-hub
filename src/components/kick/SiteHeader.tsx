import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="top">
      <Link to="/" className="brand">KiCk</Link>
      <nav aria-label="Principal">
        <Link to="/" activeOptions={{ exact: true }}>Início</Link>
        <Link to="/status">Status</Link>
        <Link to="/suporte">Suporte</Link>
      </nav>
    </header>
  );
}
