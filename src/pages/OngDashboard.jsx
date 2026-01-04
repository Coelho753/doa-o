import { useEffect, useState } from "react";
import axios from "axios";

export default function OngDashboard() {
  const [reservedDonations, setReservedDonations] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    async function fetchReserved() {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/donations/ong",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );
        setReservedDonations(res.data);
      } catch (err) {
        console.error(err);
      }
    }

    fetchReserved();
  }, [token]);

  return (
    <div>
      <h2>Doações da ONG</h2>

      {reservedDonations.length === 0 && (
        <p>Nenhuma doação cadastrada</p>
      )}

      {reservedDonations.map(d => (
        <div key={d._id}>
          <p>{d.description}</p>
        </div>
      ))}
    </div>
  );
}
