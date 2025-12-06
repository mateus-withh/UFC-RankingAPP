import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './FighterPage.css';

const FighterPage = ({ rankingsData, onUpdateFighter }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [fighter, setFighter] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({});
    const [newFight, setNewFight] = useState({
        date: '',
        event: '',
        opponent: '',
        opponent_id: '',
        result: 'W',
        method: '',
        round: '',
        time: '',
        is_title_defense: false
    });

    // Atualizar lutador quando rankingsData mudar
    useEffect(() => {
        const foundFighter = rankingsData.find(f => f.id === parseInt(id));
        if (foundFighter) {
            setFighter(foundFighter);
            setEditForm({ ...foundFighter });
        }
    }, [id, rankingsData]);

    // Obter lutadores da mesma categoria (excluindo o lutador atual)
    const sameCategoryFighters = rankingsData.filter(f =>
        f.category === fighter?.category && f.id !== fighter?.id
    );

    const handleEditSave = () => {
        onUpdateFighter(editForm);
        setFighter(editForm);
        setIsEditing(false);
    };

    const handleAddFight = () => {
        if (!newFight.date || !newFight.opponent || !newFight.method) {
            alert('Preencha pelo menos data, oponente e método');
            return;
        }

        // Encontrar o oponente
        const opponent = newFight.opponent_id && newFight.opponent_id !== 'custom'
            ? rankingsData.find(f => f.id === parseInt(newFight.opponent_id))
            : null;

        console.log('Oponente encontrado:', opponent);

        // Criar cópias dos lutadores para atualização
        const updatedFighter = JSON.parse(JSON.stringify(fighter));
        let updatedOpponent = opponent ? JSON.parse(JSON.stringify(opponent)) : null;

        // Função para atualizar record - CORRIGIDO O NOME
        const updateRecord = (currentRecord, result, isAdding = true) => {
            const cleanRecord = currentRecord.split(' ')[0];
            const recordParts = cleanRecord.split('-');
            let wins = parseInt(recordParts[0]) || 0;
            let losses = parseInt(recordParts[1]) || 0;
            let draws = parseInt(recordParts[2]) || 0;

            if (isAdding) {
                if (result === 'W') wins++;
                else if (result === 'L') losses++;
                else if (result === 'D') draws++;
            } else {
                if (result === 'W') wins = Math.max(0, wins - 1);
                else if (result === 'L') losses = Math.max(0, losses - 1);
                else if (result === 'D') draws = Math.max(0, draws - 1);
            }

            return `${wins}-${losses}-${draws}`;
        };

        // Criar objeto da luta para o lutador atual
        const newFightForFighter = {
            date: newFight.date,
            event: newFight.event,
            opponent: opponent ? opponent.name : newFight.opponent,
            opponent_id: opponent ? opponent.id : null,
            result: newFight.result,
            method: newFight.method,
            round: newFight.round || '',
            time: newFight.time || '',
            is_title_defense: newFight.is_title_defense
        };

        // ATUALIZAR LUTADOR ATUAL
        const updatedRecentFights = [
            {
                opponent: opponent ? opponent.name : newFight.opponent,
                result: newFight.result,
                method: newFight.method,
                date: newFight.date,
                event: newFight.event
            },
            ...(updatedFighter.recent_fights || []).slice(0, 2)
        ];

        const updatedCareerHistory = [
            newFightForFighter,
            ...(updatedFighter.career_history || [])
        ];

        // CORRIGIDO: usando updateRecord (sem "Fighter" no nome)
        updatedFighter.record = updateRecord(updatedFighter.record, newFight.result, true);

        if (newFight.is_title_defense && newFight.result === 'W') {
            updatedFighter.title_defenses = (updatedFighter.title_defenses || 0) + 1;
        }

        updatedFighter.recent_fights = updatedRecentFights;
        updatedFighter.career_history = updatedCareerHistory;

        // ATUALIZAR OPONENTE SE EXISTIR
        if (updatedOpponent) {
            const opponentResult = newFight.result === 'W' ? 'L' :
                newFight.result === 'L' ? 'W' :
                    newFight.result;

            const newFightForOpponent = {
                date: newFight.date,
                event: newFight.event,
                opponent: fighter.name,
                opponent_id: fighter.id,
                result: opponentResult,
                method: newFight.method,
                round: newFight.round || '',
                time: newFight.time || '',
                is_title_defense: false
            };

            const opponentRecentFights = [
                {
                    opponent: fighter.name,
                    result: opponentResult,
                    method: newFight.method,
                    date: newFight.date,
                    event: newFight.event
                },
                ...(updatedOpponent.recent_fights || []).slice(0, 2)
            ];

            const opponentCareerHistory = [
                newFightForOpponent,
                ...(updatedOpponent.career_history || [])
            ];

            // CORRIGIDO: usando updateRecord (sem "Fighter" no nome)
            updatedOpponent.record = updateRecord(updatedOpponent.record, opponentResult, true);
            updatedOpponent.recent_fights = opponentRecentFights;
            updatedOpponent.career_history = opponentCareerHistory;

            onUpdateFighter(updatedOpponent);
        }

        // Atualizar o lutador atual
        onUpdateFighter(updatedFighter);

        // Limpar formulário
        setNewFight({
            date: '',
            event: '',
            opponent: '',
            opponent_id: '',
            result: 'W',
            method: '',
            round: '',
            time: '',
            is_title_defense: false
        });

        alert('Luta adicionada com sucesso!' + (opponent ? ` Cartel de ${opponent.name} também atualizado.` : ''));
    };

    const handleDeleteFight = (fightIndex) => {
        if (!window.confirm('Tem certeza que deseja remover esta luta?')) return;

        const updatedFighter = { ...fighter };
        const removedFight = updatedFighter.career_history[fightIndex];

        // Encontrar o oponente se existir ID
        let opponentToUpdate = null;
        if (removedFight.opponent_id) {
            opponentToUpdate = rankingsData.find(f => f.id === removedFight.opponent_id);
        }

        // Função para atualizar record (a mesma da handleAddFight)
        const updateRecord = (currentRecord, result, isAdding = true) => {
            const cleanRecord = currentRecord.split(' ')[0];
            const recordParts = cleanRecord.split('-');
            let wins = parseInt(recordParts[0]) || 0;
            let losses = parseInt(recordParts[1]) || 0;
            let draws = parseInt(recordParts[2]) || 0;

            if (isAdding) {
                if (result === 'W') wins++;
                else if (result === 'L') losses++;
                else if (result === 'D') draws++;
            } else {
                if (result === 'W') wins = Math.max(0, wins - 1);
                else if (result === 'L') losses = Math.max(0, losses - 1);
                else if (result === 'D') draws = Math.max(0, draws - 1);
            }

            return `${wins}-${losses}-${draws}`;
        };

        // CORRIGIDO: usando updateRecord (não updateFighterRecord)
        updatedFighter.record = updateRecord(updatedFighter.record, removedFight.result, false);

        // Recalcular defesas de título
        if (removedFight.is_title_defense && removedFight.result === 'W') {
            updatedFighter.title_defenses = Math.max(0, (updatedFighter.title_defenses || 0) - 1);
        }

        // Remover do histórico
        updatedFighter.career_history = updatedFighter.career_history.filter((_, index) => index !== fightIndex);

        // Recalcular lutas recentes (primeiras 3 do histórico atualizado)
        updatedFighter.recent_fights = updatedFighter.career_history.slice(0, 3);

        // Atualizar oponente se existir
        if (opponentToUpdate) {
            const updatedOpponent = { ...opponentToUpdate };

            // Encontrar e remover a luta correspondente do oponente
            const opponentFightIndex = updatedOpponent.career_history.findIndex(
                fight => fight.opponent_id === fighter.id && fight.date === removedFight.date
            );

            if (opponentFightIndex !== -1) {
                const removedOpponentFight = updatedOpponent.career_history[opponentFightIndex];

                // CORRIGIDO: usando updateRecord (não updateFighterRecord)
                updatedOpponent.record = updateRecord(updatedOpponent.record, removedOpponentFight.result, false);

                // Remover do histórico do oponente
                updatedOpponent.career_history = updatedOpponent.career_history.filter((_, index) => index !== opponentFightIndex);

                // Recalcular lutas recentes do oponente
                updatedOpponent.recent_fights = updatedOpponent.career_history.slice(0, 3);

                onUpdateFighter(updatedOpponent);
            }
        }

        setFighter(updatedFighter);
        setEditForm(updatedFighter);
        onUpdateFighter(updatedFighter);
    };

    const handleOpponentSelect = (opponentId) => {
        if (opponentId) {
            const selectedOpponent = sameCategoryFighters.find(f => f.id === parseInt(opponentId));
            setNewFight({
                ...newFight,
                opponent_id: opponentId,
                opponent: selectedOpponent ? selectedOpponent.name : ''
            });
        } else {
            setNewFight({
                ...newFight,
                opponent_id: '',
                opponent: ''
            });
        }
    };

    if (!fighter) {
        return (
            <div className="fighter-page">
                <div className="container">
                    <div className="fighter-not-found">
                        <h2>Lutador não encontrado</h2>
                        <button onClick={() => navigate('/')}>Voltar para Rankings</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="fighter-page">
            <div className="container">
                <button className="back-button" onClick={() => navigate('/')}>
                    ← Voltar para Rankings
                </button>

                <div className="fighter-header">
                    <div className="fighter-main-info">
                        <img src={fighter.image_url} alt={fighter.name} className="fighter-page-photo" />
                        <div className="fighter-page-details">
                            <h1>{fighter.name}</h1>
                            {fighter.nickname && <h2>"{fighter.nickname}"</h2>}
                            <div className="fighter-stats">
                                <div className="stat-item">
                                    <span className="stat-label">Record:</span>
                                    <span className="stat-value">{fighter.record}</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-label">Posição:</span>
                                    <span className="stat-value">
                                        {fighter.position === 0 ? 'CAMPEÃO' : `#${fighter.position}`}
                                    </span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-label">Defesas:</span>
                                    <span className="stat-value">{fighter.title_defenses || 0}</span>
                                </div>
                                <div className="stat-item">
                                    <span className="stat-label">Categoria:</span>
                                    <span className="stat-value">{fighter.category}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button
                        className="edit-toggle-button"
                        onClick={() => setIsEditing(!isEditing)}
                    >
                        {isEditing ? 'Cancelar Edição' : 'Editar Lutador'}
                    </button>
                </div>

                {isEditing ? (
                    <div className="edit-section">
                        <h3>Editar Informações</h3>
                        <div className="edit-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Nome:</label>
                                    <input
                                        type="text"
                                        value={editForm.name || ''}
                                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Apelido:</label>
                                    <input
                                        type="text"
                                        value={editForm.nickname || ''}
                                        onChange={(e) => setEditForm({ ...editForm, nickname: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>Idade:</label>
                                    <input
                                        type="number"
                                        value={editForm.age || ''}
                                        onChange={(e) => setEditForm({ ...editForm, age: parseInt(e.target.value) })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Altura:</label>
                                    <input
                                        type="text"
                                        value={editForm.height || ''}
                                        onChange={(e) => setEditForm({ ...editForm, height: e.target.value })}
                                        placeholder="6'2\"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Peso:</label>
                                    <input
                                        type="text"
                                        value={editForm.weight || ''}
                                        onChange={(e) => setEditForm({ ...editForm, weight: e.target.value })}
                                        placeholder="170 lbs"
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label>País:</label>
                                    <input
                                        type="text"
                                        value={editForm.country || ''}
                                        onChange={(e) => setEditForm({ ...editForm, country: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Treina em:</label>
                                    <input
                                        type="text"
                                        value={editForm.fighting_out_of || ''}
                                        onChange={(e) => setEditForm({ ...editForm, fighting_out_of: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-group full-width">
                                <label>URL da Foto:</label>
                                <input
                                    type="text"
                                    value={editForm.image_url || ''}
                                    onChange={(e) => setEditForm({ ...editForm, image_url: e.target.value })}
                                />
                            </div>

                            <div className="form-actions">
                                <button onClick={handleEditSave} className="save-button">
                                    Salvar Alterações
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="fighter-info-section">
                        <div className="info-grid">
                            <div className="info-card">
                                <h3>Informações Pessoais</h3>
                                <div className="info-list">
                                    <div className="info-item">
                                        <span>Idade:</span>
                                        <span>{fighter.age || 'N/A'}</span>
                                    </div>
                                    <div className="info-item">
                                        <span>Altura:</span>
                                        <span>{fighter.height || 'N/A'}</span>
                                    </div>
                                    <div className="info-item">
                                        <span>Peso:</span>
                                        <span>{fighter.weight || 'N/A'}</span>
                                    </div>
                                    <div className="info-item">
                                        <span>País:</span>
                                        <span>{fighter.country || 'N/A'}</span>
                                    </div>
                                    <div className="info-item">
                                        <span>Treina em:</span>
                                        <span>{fighter.fighting_out_of || 'N/A'}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="info-card">
                                <h3>Lutas Recentes</h3>
                                {fighter.recent_fights && fighter.recent_fights.length > 0 ? (
                                    <div className="fights-list">
                                        {fighter.recent_fights.map((fight, index) => (
                                            <div key={index} className={`fight-item ${fight.result === 'W' ? 'win' : 'loss'}`}>
                                                <div className="fight-result">{fight.result}</div>
                                                <div className="fight-details">
                                                    <div className="fight-opponent">vs {fight.opponent}</div>
                                                    <div className="fight-method">{fight.method}</div>
                                                    <div className="fight-meta">{fight.event} • {fight.date}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p>Nenhuma luta recente</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                <div className="add-fight-section">
                    <h3>Adicionar Nova Luta</h3>
                    <div className="add-fight-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label>Data:</label>
                                <input
                                    type="date"
                                    value={newFight.date}
                                    onChange={(e) => setNewFight({ ...newFight, date: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Evento:</label>
                                <input
                                    type="text"
                                    value={newFight.event}
                                    onChange={(e) => setNewFight({ ...newFight, event: e.target.value })}
                                    placeholder="UFC 300"
                                />
                            </div>
                            <div className="form-group">
                                <label>Oponente:</label>
                                <select
                                    value={newFight.opponent_id}
                                    onChange={(e) => handleOpponentSelect(e.target.value)}
                                >
                                    <option value="">-- Selecionar Oponente --</option>
                                    {sameCategoryFighters.map(opponent => (
                                        <option key={opponent.id} value={opponent.id}>
                                            {opponent.name} ({opponent.record})
                                        </option>
                                    ))}
                                    <option value="custom">-- Adicionar Oponente Manualmente --</option>
                                </select>
                            </div>
                        </div>

                        {newFight.opponent_id === 'custom' && (
                            <div className="form-row">
                                <div className="form-group full-width">
                                    <label>Nome do Oponente (manual):</label>
                                    <input
                                        type="text"
                                        value={newFight.opponent}
                                        onChange={(e) => setNewFight({ ...newFight, opponent: e.target.value })}
                                        placeholder="Digite o nome do oponente"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="form-row">
                            <div className="form-group">
                                <label>Resultado:</label>
                                <select
                                    value={newFight.result}
                                    onChange={(e) => setNewFight({ ...newFight, result: e.target.value })}
                                >
                                    <option value="W">Vitória</option>
                                    <option value="L">Derrota</option>
                                    <option value="D">Empate</option>
                                    <option value="NC">No Contest</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Método:</label>
                                <input
                                    type="text"
                                    value={newFight.method}
                                    onChange={(e) => setNewFight({ ...newFight, method: e.target.value })}
                                    placeholder="KO, Decision, Submission..."
                                />
                            </div>
                            <div className="form-group">
                                <label>Round:</label>
                                <input
                                    type="number"
                                    value={newFight.round}
                                    onChange={(e) => setNewFight({ ...newFight, round: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Tempo:</label>
                                <input
                                    type="text"
                                    value={newFight.time}
                                    onChange={(e) => setNewFight({ ...newFight, time: e.target.value })}
                                    placeholder="4:20"
                                />
                            </div>
                        </div>

                        {/* BLOCO CORRIGIDO - SEM RESTRIÇÃO */}
                        <div className="form-row">
                            <div className="form-group checkbox-group">
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={newFight.is_title_defense}
                                        onChange={(e) => setNewFight({ ...newFight, is_title_defense: e.target.checked })}
                                    />
                                    Defesa de Cinturão?
                                </label>
                                <small className="checkbox-help">
                                    Marque se esta foi uma defesa de cinturão (apenas para lutas de título)
                                </small>
                            </div>
                        </div>

                        <button onClick={handleAddFight} className="add-fight-button">
                            Adicionar Luta
                        </button>
                    </div>
                </div>

                <div className="career-history-section">
                    <h3>Histórico Completo de Lutas</h3>
                    {fighter.career_history && fighter.career_history.length > 0 ? (
                        <div className="career-history">
                            {fighter.career_history.map((fight, index) => (
                                <div key={index} className={`career-fight-item ${fight.result === 'W' ? 'win' : 'loss'}`}>
                                    <div className="fight-result">{fight.result}</div>
                                    <div className="fight-details">
                                        <div className="fight-main">
                                            <span className="opponent">
                                                vs {fight.opponent}
                                                {fight.opponent_id && (
                                                    <button
                                                        className="view-opponent-btn"
                                                        onClick={() => navigate(`/fighter/${fight.opponent_id}`)}
                                                        title="Ver perfil do oponente"
                                                    >
                                                        👁️
                                                    </button>
                                                )}
                                            </span>
                                            <span className="method">{fight.method}</span>
                                            {fight.is_title_defense && (
                                                <span className="title-defense-badge">🏆 Defesa</span>
                                            )}
                                        </div>
                                        <div className="fight-meta">
                                            {fight.event} • {fight.date}
                                            {fight.round && ` • R${fight.round}`}
                                            {fight.time && ` • ${fight.time}`}
                                        </div>
                                    </div>
                                    <button
                                        className="delete-fight-button"
                                        onClick={() => handleDeleteFight(index)}
                                        title="Remover luta"
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p>Nenhuma luta no histórico</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FighterPage;