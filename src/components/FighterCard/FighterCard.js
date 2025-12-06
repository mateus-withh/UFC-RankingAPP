import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FighterCard.css';

const FighterCard = ({ fighter, isChampion = false }) => {
    const [showDetails, setShowDetails] = useState(false);
    const [activeTab, setActiveTab] = useState('recent');
    const navigate = useNavigate();

    const getStreakColor = (record) => {
        const wins = (record.match(/W/g) || []).length;
        const losses = (record.match(/L/g) || []).length;

        if (wins > losses) return '#10b981';
        if (losses > wins) return '#ef4444';
        return '#6b7280';
    };

    const getPositionText = () => {
        if (fighter.position === 0) return 'CAMPEÃO';
        return `#${fighter.position}`;
    };

    const getPositionClass = () => {
        if (fighter.position === 0) return 'champion';
        return 'contender';
    };

    const handleFighterClick = () => {
        navigate(`/fighter/${fighter.id}`);
    };

    return (
        <div
            className={`fighter-card ${getPositionClass()} ${showDetails ? 'expanded' : ''}`}
            onClick={() => !showDetails && setShowDetails(true)}
        >
            <div className="fighter-main-info">
                <div className={`position-badge ${getPositionClass()}`}>
                    {getPositionText()}
                </div>

                <div className="fighter-basic-info">
                    <img
                        src={fighter.image_url}
                        alt={fighter.name}
                        className="fighter-photo"
                    />
                    <div className="fighter-text-info">
                        <h3 className="fighter-name">{fighter.name}</h3>
                        <div className="fighter-meta">
                            <span className="fighter-record">{fighter.record}</span>
                            {fighter.nickname && (
                                <span className="fighter-nickname">"{fighter.nickname}"</span>
                            )}
                        </div>
                        <div className="fighter-category">{fighter.category}</div>
                    </div>
                </div>

                <div
                    className="streak-badge"
                    style={{ backgroundColor: getStreakColor(fighter.record) }}
                >
                    {fighter.record.split('-')[0]}W
                </div>

                <button
                    className="view-profile-button"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleFighterClick();
                    }}
                    title="Ver perfil completo"
                >
                    👁️
                </button>
            </div>

            {showDetails && (
                <div className="fighter-details">
                    <div className="details-header">
                        <h4>Detalhes do Lutador</h4>
                        <div className="details-actions">
                            <button
                                className="view-profile-btn"
                                onClick={handleFighterClick}
                            >
                                Ver Perfil Completo
                            </button>
                            <button
                                className="close-details"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setShowDetails(false);
                                }}
                            >
                                ×
                            </button>
                        </div>
                    </div>

                    <div className="details-tabs">
                        <button
                            className={`tab ${activeTab === 'recent' ? 'active' : ''}`}
                            onClick={() => setActiveTab('recent')}
                        >
                            Lutas Recentes
                        </button>
                        <button
                            className={`tab ${activeTab === 'career' ? 'active' : ''}`}
                            onClick={() => setActiveTab('career')}
                        >
                            Histórico
                        </button>
                        <button
                            className={`tab ${activeTab === 'info' ? 'active' : ''}`}
                            onClick={() => setActiveTab('info')}
                        >
                            Informações
                        </button>
                    </div>

                    <div className="tab-content">
                        {activeTab === 'recent' && (
                            <div className="recent-fights">
                                <h5>Últimas 3 Lutas</h5>
                                {fighter.recent_fights && fighter.recent_fights.length > 0 ? (
                                    fighter.recent_fights.map((fight, index) => (
                                        <div key={index} className={`fight-item ${fight.result === 'W' ? 'win' : 'loss'}`}>
                                            <div className="fight-result">{fight.result}</div>
                                            <div className="fight-details">
                                                <div className="fight-opponent">vs {fight.opponent}</div>
                                                <div className="fight-method">{fight.method}</div>
                                                <div className="fight-event">{fight.event} • {fight.date}</div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p>Nenhuma luta recente</p>
                                )}
                            </div>
                        )}

                        {activeTab === 'career' && (
                            <div className="career-history">
                                <div className="career-stats">
                                    <div className="stat">
                                        <span className="stat-label">Defesas de Título:</span>
                                        <span className="stat-value">{fighter.title_defenses || 0}</span>
                                    </div>
                                    {fighter.next_fight && (
                                        <div className="stat next-fight">
                                            <span className="stat-label">Próxima Luta:</span>
                                            <span className="stat-value">{fighter.next_fight.opponent} • {fighter.next_fight.date}</span>
                                        </div>
                                    )}
                                </div>

                                <h5>Histórico de Carreira</h5>
                                {fighter.career_history && fighter.career_history.slice(0, 5).map((fight, index) => (
                                    <div key={index} className="career-fight-item">
                                        <div className={`career-result ${fight.result === 'W' ? 'win' : 'loss'}`}>
                                            {fight.result}
                                        </div>
                                        <div className="career-fight-details">
                                            <div className="career-opponent">
                                                {fight.opponent}
                                                {fight.opponent_id && (
                                                    <button
                                                        className="view-opponent-btn-small"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            navigate(`/fighter/${fight.opponent_id}`);
                                                        }}
                                                        title="Ver perfil do oponente"
                                                    >
                                                        👁️
                                                    </button>
                                                )}
                                            </div>
                                            <div className="career-method">{fight.method}</div>
                                            <div className="career-event">{fight.event} • {fight.date}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'info' && (
                            <div className="fighter-info">
                                <div className="info-grid">
                                    <div className="info-item">
                                        <span className="info-label">Idade:</span>
                                        <span className="info-value">{fighter.age || 'N/A'}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Altura:</span>
                                        <span className="info-value">{fighter.height || 'N/A'}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Peso:</span>
                                        <span className="info-value">{fighter.weight || 'N/A'}</span>
                                    </div>
                                    {fighter.country && (
                                        <div className="info-item">
                                            <span className="info-label">País:</span>
                                            <span className="info-value">{fighter.country}</span>
                                        </div>
                                    )}
                                    {fighter.fighting_out_of && (
                                        <div className="info-item">
                                            <span className="info-label">Treina em:</span>
                                            <span className="info-value">{fighter.fighting_out_of}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default FighterCard;