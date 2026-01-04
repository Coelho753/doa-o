import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("USER");

  async function handleRegister(e) {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:4000/api/auth/register", {
        name,
        email,
        password,
        role
      });

      localStorage.setItem("token", res.data.token);

      if (role === "ONG") {
        navigate("/dashboard-ong");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      alert(err.response?.data?.error || "Erro ao cadastrar");
    }
  }

  return (
    <div>
      <h2>Criar Conta</h2>

      <form onSubmit={handleRegister}>
        <input
          placeholder="Nome"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          placeholder="Senha"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <select value={role} onChange={e => setRole(e.target.value)}>
          <option value="USER">Usuário</option>
          <option value="ONG">ONG</option>
        </select>

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}
