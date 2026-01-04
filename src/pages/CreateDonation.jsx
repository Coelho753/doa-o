import { useState } from "react";
import axios from "axios";

export default function CreateDonation() {
  const [type, setType] = useState("Alimento");
  const [description, setDescription] = useState("");
  const [totalQuantity, setTotalQuantity] = useState("");
  const [unit, setUnit] = useState("kg");

  async function handleSubmit(e) {
    e.preventDefault();

    const token = localStorage.getItem("token");
    console.log("TOKEN:", token);

    await axios.post(
      "http://localhost:4000/api/donations",
      {
        type,
        description,
        totalQuantity: Number(totalQuantity),
        unit
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Doação criada!");
  }

  return (
    <form onSubmit={handleSubmit}>
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="Alimento">Alimento</option>
        <option value="Roupa">Roupa</option>
      </select>

      <input
        placeholder="Descrição"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <input
        type="number"
        placeholder="Quantidade"
        value={totalQuantity}
        onChange={e => setTotalQuantity(e.target.value)}
      />

      <select value={unit} onChange={e => setUnit(e.target.value)}>
        <option value="kg">Kg</option>
        <option value="unidade">Unidade</option>
      </select>

      <button type="submit">Publicar</button>
    </form>
  );
}
