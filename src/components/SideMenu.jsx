import { Link } from "react-router-dom";

export default function SideMenu({ close }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 60,
        left: 20,
        background: "#fff",
        borderRadius: 12,
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        zIndex: 999,
        width: "180px",        // <-- IMPEDE DE EXPANDIR
        maxHeight: "200px"     // <-- NÃO DEIXA TOMAR A TELA TODA
      }}
    >
      <Link to="/dashboard" onClick={close}>Dashboard</Link>
      <Link to="/donations/new" onClick={close}>Doar</Link>
      <Link to="/" onClick={close}>Sair</Link>
    </div>
  );
}
