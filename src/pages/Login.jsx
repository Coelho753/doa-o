import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:4000/api/auth/login",
        { email, password }
      );

      // ✅ GUARDA APENAS O QUE EXISTE
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // ✅ REDIRECIONAMENTO CORRETO
      if (res.data.role === "ONG") {
        navigate("/dashboard-ong");
      } else {
        navigate("/dashboard");
      }

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Erro ao fazer login");
    }
  }

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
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

        <button type="submit">Entrar</button>

        <button onClick={() => navigate("/register")}>
          Criar conta
        </button>

      </form>
    </div>
  );
}
