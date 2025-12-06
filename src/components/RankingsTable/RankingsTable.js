import React from 'react';
import FighterCard from '../FighterCard/FighterCard';
import './RankingsTable.css';

const RankingsTable = ({ fighters, weightClassName }) => {
  if (!fighters || fighters.length === 0) {
    return (
      <div className="rankings-table">
        <div className="table-header">
          <h2 className="table-title">
            {weightClassName} Rankings
            <span className="fighter-count">(0 lutadores)</span>
          </h2>
        </div>
        <div className="no-fighters-message">
          <h3>Nenhum lutador encontrado</h3>
          <p>Não há lutadores cadastrados nesta divisão.</p>
          <p>Use o botão "Importar Lutadores" para adicionar dados.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rankings-table">
      <div className="table-header">
        <h2 className="table-title">
          {weightClassName} Rankings
          <span className="fighter-count">({fighters.length} lutadores)</span>
        </h2>
      </div>
      
      <div className="fighters-list">
        {fighters.map((fighter) => (
          <FighterCard 
            key={`${fighter.position}-${fighter.id}-${fighter.name}`} 
            fighter={fighter} 
            isChampion={fighter.position === 0}
          />
        ))}
      </div>
    </div>
  );
};

export default RankingsTable;