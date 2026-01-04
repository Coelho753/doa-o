import { useSwipeable } from 'react-swipeable';
import '../styles/swipe.css';

export default function DonationCard({ donation, onNext }) {
  const handlers = useSwipeable({
    onSwipedLeft: onNext,
    onSwipedRight: onNext,
    trackMouse: true
  });

  return (
    <div {...handlers} className="donation-card">
      <h2>{donation.title}</h2>
      <p>{donation.description}</p>

      <span className="donation-tag">{donation.category}</span>
    </div>
  );
}
