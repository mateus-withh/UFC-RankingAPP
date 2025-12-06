import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import './EventPage.css';

const EventPage = ({ rankingsData }) => {
    const { eventName } = useParams();
    const navigate = useNavigate();
    const [eventFights, setEventFights] = useState([]);
    const [eventDate, setEventDate] = useState('');

    useEffect(() => {
        // Coletar todas as lutas do evento
        const fights = [];
        let eventDate = '';

        rankingsData.forEach(fighter => {
            if (fighter.career_history) {
                fighter.career_history.forEach(fight => {
                    if (fight.event === eventName) {
                        fights.push({
                            fighter: fighter.name,
                            fighterId: fighter.id,
                            opponent: fight.opponent,
                            opponentId: fight.opponent_id,
                            result: fight.result,
                            method: fight.method,
                            round: fight.round,
                            time: fight.time,
                            is_title_defense: fight.is_title_defense,
                            date: fight.date
                        });
                        
                        // Pegar a data do evento (assumindo que todas as lutas do mesmo evento têm a mesma data)
                        if (!eventDate && fight.date) {
                            eventDate = fight.date;
                        }
                    }
                });
            }
        });

        // Remover duplicatas (cada luta aparece duas vezes - uma para cada lutador)
        const uniqueFights = [];
        const fightKeys = new Set();

        fights.forEach(fight => {
            const key = `${fight.fighterId}-${fight.opponentId}-${fight.date}`;
            const reverseKey = `${fight.opponentId}-${fight.fighterId}-${fight.date}`;
            
            if (!fightKeys.has(key) && !fightKeys.has(reverseKey)) {
                fightKeys.add(key);
                uniqueFights.push(fight);
            }
        });

        setEventFights(uniqueFights);
        setEventDate(eventDate);
    }, [eventName, rankingsData]);

    const getEventFighters = () => {
        const fighters = new Set();
        eventFights.forEach(fight => {
            fighters.add(fight.fighter);
            fighters.add(fight.opponent);
        });
        return Array.from(fighters);
    };

    if (eventFights.length === 0) {
        return (
            <div className="event-page">
                <div className="container">
                    <button className="back-button" onClick={() => navigate('/')}>
                        ← Voltar para Rankings
                    </button>
                    <div className="event-not-found">
                        <h2>Evento não encontrado</h2>
                        <p>Nenhuma luta encontrada para o evento: <strong>"{eventName}"</strong></p>
                        <button onClick={() => navigate('/events')}>Ver Todos os Eventos</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="event-page">
            <div className="container">
                <button className="back-button" onClick={() => navigate('/events')}>
                    ← Voltar para Eventos
                </button>

                <div className="event-header">
                    <h1>{eventName}</h1>
                    {eventDate && (
                        <div className="event-date">
                            {new Date(eventDate).toLocaleDateString('pt-BR', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </div>
                    )}
                    <div className="event-stats">
                        <span className="stat">{eventFights.length} lutas</span>
                        <span className="stat">{getEventFighters().length} lutadores</span>
                    </div>
                </div>

                <div className="fights-list">
                    <h2>Card do Evento</h2>
                    {eventFights.map((fight, index) => (
                        <div key={index} className={`fight-card ${fight.is_title_defense ? 'title-fight' : ''}`}>
                            {fight.is_title_defense && (
                                <div className="title-fight-badge">🏆 Luta de Cinturão</div>
                            )}
                            <div className="fight-main">
                                <div className="fighter-result">
                                    <Link to={`/fighter/${fight.fighterId}`} className="fighter-name">
                                        {fight.fighter}
                                    </Link>
                                    <div className={`result ${fight.result === 'W' ? 'win' : 'loss'}`}>
                                        {fight.result === 'W' ? 'VITÓRIA' : 'DERROTA'}
                                    </div>
                                </div>
                                
                                <div className="vs">vs</div>
                                
                                <div className="fighter-result">
                                    <Link to={`/fighter/${fight.opponentId}`} className="fighter-name">
                                        {fight.opponent}
                                    </Link>
                                    <div className={`result ${fight.result === 'L' ? 'win' : 'loss'}`}>
                                        {fight.result === 'L' ? 'VITÓRIA' : 'DERROTA'}
                                    </div>
                                </div>
                            </div>
                            
                            <div className="fight-details">
                                <div className="method">{fight.method}</div>
                                {fight.round && (
                                    <div className="round-time">
                                        Round {fight.round}
                                        {fight.time && ` • ${fight.time}`}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default EventPage;