import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './EventsList.css';

const EventsList = ({ rankingsData }) => {
    const [events, setEvents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // Coletar todos os eventos únicos
        const eventMap = new Map();

        rankingsData.forEach(fighter => {
            if (fighter.career_history) {
                fighter.career_history.forEach(fight => {
                    if (fight.event) {
                        if (!eventMap.has(fight.event)) {
                            eventMap.set(fight.event, {
                                name: fight.event,
                                date: fight.date,
                                fightCount: 0,
                                fighters: new Set()
                            });
                        }
                        
                        const event = eventMap.get(fight.event);
                        event.fightCount++;
                        event.fighters.add(fighter.name);
                        event.fighters.add(fight.opponent);
                        
                        // Manter a data mais recente
                        if (fight.date && (!event.date || fight.date > event.date)) {
                            event.date = fight.date;
                        }
                    }
                });
            }
        });

        // Converter para array e ordenar por data (mais recente primeiro)
        const eventsArray = Array.from(eventMap.values()).map(event => ({
            ...event,
            fighterCount: event.fighters.size
        })).sort((a, b) => {
            if (!a.date && !b.date) return 0;
            if (!a.date) return 1;
            if (!b.date) return -1;
            return new Date(b.date) - new Date(a.date);
        });

        setEvents(eventsArray);
    }, [rankingsData]);

    const filteredEvents = events.filter(event =>
        event.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="events-list-page">
            <div className="container">
                <button className="back-button" onClick={() => navigate('/')}>
                    ← Voltar para Rankings
                </button>

                <div className="events-header">
                    <h1>Eventos de MMA</h1>
                    <p>Lista completa de todos os eventos cadastrados</p>
                    
                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Buscar evento..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="search-input"
                        />
                    </div>
                </div>

                <div className="events-stats">
                    <div className="stat-card">
                        <span className="stat-number">{events.length}</span>
                        <span className="stat-label">Eventos</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">
                            {events.reduce((total, event) => total + event.fightCount, 0)}
                        </span>
                        <span className="stat-label">Lutas</span>
                    </div>
                </div>

                <div className="events-grid">
                    {filteredEvents.map((event, index) => (
                        <Link key={index} to={`/event/${encodeURIComponent(event.name)}`} className="event-card">
                            <div className="event-card-header">
                                <h3>{event.name}</h3>
                                {event.date && (
                                    <div className="event-date">
                                        {new Date(event.date).toLocaleDateString('pt-BR')}
                                    </div>
                                )}
                            </div>
                            <div className="event-card-stats">
                                <div className="event-stat">
                                    <span className="stat-number">{event.fightCount}</span>
                                    <span className="stat-label">lutas</span>
                                </div>
                                <div className="event-stat">
                                    <span className="stat-number">{event.fighterCount}</span>
                                    <span className="stat-label">lutadores</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {filteredEvents.length === 0 && (
                    <div className="no-events">
                        <h3>Nenhum evento encontrado</h3>
                        <p>{searchTerm ? 'Tente buscar com outros termos.' : 'Adicione lutas para ver os eventos aqui.'}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventsList;