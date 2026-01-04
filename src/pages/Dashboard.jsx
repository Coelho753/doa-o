import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    let isMounted = true;

    async function loadDonations() {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/donations/available"
        );

        if (isMounted) {
          setDonations(res.data);
        }
      } catch (err) {
        console.error(err);
      }
    }

    loadDonations();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div>
      <h2>Doações disponíveis</h2>

      {donations.length === 0 && <p>Nenhuma doação disponível</p>}

      {donations.map(d => (
        <div key={d._id}>
          <p>{d.description}</p>
          <p>
            {d.remainingQuantity} {d.unit}
          </p>
        </div>
      ))}
    </div>
  );
}
