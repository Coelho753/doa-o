import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function EconomicForm() {
  const navigate = useNavigate();

  const [income, setIncome] = useState("");
  const [dependents, setDependents] = useState("");
  const [employmentStatus, setEmploymentStatus] = useState("");
  const [housingType, setHousingType] = useState("");

  function getUserId() {
    const token = localStorage.getItem("token");
    if (!token) return null;

    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.id;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const userId = getUserId();
    if (!userId) {
      alert("Usuário não autenticado");
      return;
    }

    try {
      await axios.put(
        `http://localhost:4000/api/users/economic-info/${userId}`,
        {
          employmentStatus,
          housingType,
          income: Number(income),
          dependents: Number(dependents)
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        }
      );

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Erro ao salvar informações econômicas");
    }
  }

  return (
    <div style={{ padding: 30 }}>
      <h2>Informações Econômicas</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Renda mensal"
          value={income}
          onChange={e => setIncome(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Número de dependentes"
          value={dependents}
          onChange={e => setDependents(e.target.value)}
          min="0"
          required
        />

        <select
          value={employmentStatus}
          onChange={e => setEmploymentStatus(e.target.value)}
          required
        >
          <option value="">Situação de emprego</option>
          <option value="empregado">Empregado</option>
          <option value="desempregado">Desempregado</option>
        </select>

        <select
          value={housingType}
          onChange={e => setHousingType(e.target.value)}
          required
        >
          <option value="">Tipo de moradia</option>
          <option value="aluguel">Aluguel</option>
          <option value="casa_propria">Casa própria</option>
        </select>

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
