import { useEffect, useState } from 'react';
import api from '../api/api';
import DonationCard from '../components/Card';

export default function Home() {
  const [donations, setDonations] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    api.get('/donations').then(res => setDonations(res.data));
  }, []);

  function nextCard() {
    setIndex(prev => prev + 1);
  }

  if (!donations[index]) {
    return <p style={{ textAlign: 'center' }}>Nenhuma doação disponível</p>;
  }

  return (
    <div className="swipe-container">
      <DonationCard donation={donations[index]} onNext={nextCard} />
    </div>
  );
}
