import { useParams } from 'react-router-dom';
import api from '../api/api';

export default function ScheduleDonation() {
    const { id } = useParams();

    const schedule = async () => {
        try {
            await api.post('/schedules', {
                donationId: id,
                date: new Date()
            });
            alert('Agendamento confirmado');
        } catch (error) {
            console.error(error);
            alert('Erro ao agendar doação');
        }

    }


    return (
        <div className="container">
            <h2>Agendar Doação</h2>
            <button onClick={schedule}>Confirmar</button>
        </div>
    );

}