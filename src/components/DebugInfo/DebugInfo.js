import React from 'react';

const DebugInfo = ({ data, currentFighters, activeWeightClass }) => {
  return (
    <div style={{
      background: '#f3f4f6',
      padding: '1rem',
      margin: '1rem 0',
      borderRadius: '8px',
      fontSize: '0.8rem',
      border: '1px solid #e5e5e5'
    }}>
      <h4>Debug Info:</h4>
      <p><strong>Categoria Ativa:</strong> {activeWeightClass}</p>
      <p><strong>Total de Lutadores:</strong> {data.length}</p>
      <p><strong>Lutadores na Categoria:</strong> {currentFighters.length}</p>
      <p><strong>IDs dos Lutadores:</strong> {currentFighters.map(f => f.id).join(', ')}</p>
      <details>
        <summary>Ver Dados Completos</summary>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </details>
    </div>
  );
};

export default DebugInfo;