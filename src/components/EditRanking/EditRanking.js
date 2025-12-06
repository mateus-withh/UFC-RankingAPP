import React, { useState } from 'react';
import './EditRanking.css';

const EditRanking = ({ fighters, onSave, onCancel }) => {
  const [editableFighters, setEditableFighters] = useState([...fighters]);

  const handlePositionChange = (index, newPosition) => {
    const updatedFighters = [...editableFighters];
    
    // Se alguém já tem essa posição, trocar
    const existingIndex = updatedFighters.findIndex(f => f.position === parseInt(newPosition));
    if (existingIndex !== -1) {
      updatedFighters[existingIndex].position = updatedFighters[index].position;
    }
    
    updatedFighters[index].position = parseInt(newPosition);
    setEditableFighters(updatedFighters.sort((a, b) => a.position - b.position));
  };

  const handleRecordChange = (index, newRecord) => {
    const updatedFighters = [...editableFighters];
    updatedFighters[index].record = newRecord;
    setEditableFighters(updatedFighters);
  };

  const moveFighter = (index, direction) => {
    if ((direction === 'up' && index === 0) || 
        (direction === 'down' && index === editableFighters.length - 1)) {
      return;
    }

    const updatedFighters = [...editableFighters];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    
    // Trocar posições
    [updatedFighters[index].position, updatedFighters[newIndex].position] = 
    [updatedFighters[newIndex].position, updatedFighters[index].position];
    
    setEditableFighters(updatedFighters.sort((a, b) => a.position - b.position));
  };

  const handleSave = () => {
    onSave(editableFighters);
  };

  return (
    <div className="edit-ranking-modal">
      <div className="edit-ranking-content">
        <div className="edit-header">
          <h2>Editar Ranking</h2>
          <p>Ajuste as posições e records dos lutadores</p>
        </div>

        <div className="edit-fighters-list">
          {editableFighters.map((fighter, index) => (
            <div key={fighter.id} className="edit-fighter-item">
              <div className="fighter-edit-info">
                <img src={fighter.image_url} alt={fighter.name} className="edit-fighter-photo" />
                <div className="edit-fighter-details">
                  <h4>{fighter.name}</h4>
                  {fighter.nickname && <span className="nickname">"{fighter.nickname}"</span>}
                </div>
              </div>

              <div className="edit-controls">
                <div className="position-control">
                  <label>Posição:</label>
                  <input
                    type="number"
                    min="0"
                    value={fighter.position}
                    onChange={(e) => handlePositionChange(index, e.target.value)}
                    className="position-input"
                  />
                </div>

                <div className="record-control">
                  <label>Record:</label>
                  <input
                    type="text"
                    value={fighter.record}
                    onChange={(e) => handleRecordChange(index, e.target.value)}
                    className="record-input"
                  />
                </div>

                <div className="move-buttons">
                  <button 
                    type="button"
                    onClick={() => moveFighter(index, 'up')}
                    disabled={index === 0}
                    className="move-btn up-btn"
                  >
                    ↑
                  </button>
                  <button 
                    type="button"
                    onClick={() => moveFighter(index, 'down')}
                    disabled={index === editableFighters.length - 1}
                    className="move-btn down-btn"
                  >
                    ↓
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="edit-actions">
          <button onClick={onCancel} className="cancel-btn">
            Cancelar
          </button>
          <button onClick={handleSave} className="save-btn">
            Salvar Alterações
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditRanking;