import React, { useState } from 'react';
import './ImportFighters.css';

const ImportFighters = ({ onImport }) => {
  const [jsonInput, setJsonInput] = useState('');
  const [isValidJson, setIsValidJson] = useState(true);
  const [activeTab, setActiveTab] = useState('paste');

  const handleJsonChange = (e) => {
    const value = e.target.value;
    setJsonInput(value);
    
    if (value.trim() === '') {
      setIsValidJson(true);
      return;
    }
    
    try {
      JSON.parse(value);
      setIsValidJson(true);
    } catch (error) {
      setIsValidJson(false);
    }
  };

  const handleImport = () => {
    if (!jsonInput.trim()) {
      alert('Por favor, cole o JSON ou faça upload de um arquivo.');
      return;
    }

    try {
      const parsedData = JSON.parse(jsonInput);
      
      // Validar o formato
      if (!Array.isArray(parsedData)) {
        throw new Error('O JSON deve ser um array');
      }
      
      if (parsedData.length > 0) {
        const firstItem = parsedData[0];
        if (!firstItem.position && firstItem.position !== 0) {
          throw new Error('Cada lutador deve ter uma propriedade "position"');
        }
        if (!firstItem.name) {
          throw new Error('Cada lutador deve ter uma propriedade "name"');
        }
        if (!firstItem.category) {
          throw new Error('Cada lutador deve ter uma propriedade "category"');
        }
      }
      
      onImport(parsedData);
      setJsonInput('');
      alert('Lutadores importados com sucesso!');
    } catch (error) {
      alert(`Erro ao importar: ${error.message}`);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsedData = JSON.parse(event.target.result);
        
        // Validar o formato
        if (!Array.isArray(parsedData)) {
          throw new Error('O JSON deve ser um array');
        }
        
        onImport(parsedData);
        alert('Arquivo importado com sucesso!');
      } catch (error) {
        alert(`Erro ao ler arquivo: ${error.message}`);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const sampleJSON = `[
  {
    "position": 0,
    "id": 37,
    "name": "Dricus Du Plessis",
    "category": "Middleweight",
    "record": "23-3-0",
    "image_url": "https://a.espncdn.com/combiner/i?img=/i/headshots/mma/players/full/3166126.png&w=350&h=254",
    "nickname": "Stillknocks",
    "age": 30,
    "height": "6'1\\\"",
    "weight": "185 lbs",
    "country": "South Africa",
    "recent_fights": [
      {
        "opponent": "Sean Strickland",
        "result": "W",
        "method": "Decision",
        "date": "2024-01-20",
        "event": "UFC 297"
      }
    ],
    "title_defenses": 0,
    "career_history": [
      {
        "date": "2024-01-20",
        "event": "UFC 297",
        "opponent": "Sean Strickland",
        "result": "W",
        "method": "Decision",
        "round": 5,
        "time": "5:00"
      }
    ]
  },
  {
    "position": 1,
    "id": 38,
    "name": "Khamzat Chimaev",
    "category": "Middleweight",
    "record": "15-0-0",
    "image_url": "https://a.espncdn.com/combiner/i?img=/i/headshots/mma/players/full/4684751.png&w=350&h=254",
    "nickname": "Borz",
    "age": 29,
    "height": "6'2\\\"",
    "weight": "185 lbs",
    "country": "Sweden"
  }
]`;

  const loadSampleData = () => {
    setJsonInput(sampleJSON);
    setIsValidJson(true);
  };

  return (
    <div className="import-fighters">
      <h3 className="import-title">Importar Lutadores</h3>
      
      <div className="import-tabs">
        <button 
          className={`tab-button ${activeTab === 'paste' ? 'active' : ''}`}
          onClick={() => setActiveTab('paste')}
        >
          Colar JSON
        </button>
        <button 
          className={`tab-button ${activeTab === 'upload' ? 'active' : ''}`}
          onClick={() => setActiveTab('upload')}
        >
          Upload de Arquivo
        </button>
      </div>

      {activeTab === 'paste' && (
        <div className="paste-section">
          <div className="input-header">
            <label htmlFor="json-input">Cole seu JSON abaixo:</label>
            <button 
              type="button" 
              className="sample-button"
              onClick={loadSampleData}
            >
              Carregar Exemplo
            </button>
          </div>
          
          <textarea
            id="json-input"
            className={`json-input ${!isValidJson ? 'invalid' : ''}`}
            value={jsonInput}
            onChange={handleJsonChange}
            placeholder={`Cole o JSON no formato array:\n[\n  {\n    "position": 0,\n    "name": "Campeão",\n    "category": "WeightClass",\n    ...\n  }\n]`}
            rows={15}
          />
          
          {!isValidJson && (
            <div className="error-message">
              JSON inválido. Por favor, verifique a formatação.
            </div>
          )}
          
          <button 
            className="import-button"
            onClick={handleImport}
            disabled={!isValidJson || !jsonInput.trim()}
          >
            Importar JSON
          </button>
        </div>
      )}

      {activeTab === 'upload' && (
        <div className="upload-section">
          <div className="upload-area">
            <input
              type="file"
              id="file-upload"
              accept=".json"
              onChange={handleFileUpload}
              className="file-input"
            />
            <label htmlFor="file-upload" className="upload-label">
              <div className="upload-icon">📁</div>
              <div className="upload-text">
                <strong>Clique para fazer upload</strong>
                <span>ou arraste um arquivo JSON</span>
              </div>
            </label>
          </div>
          
          <div className="upload-info">
            <h4>Formato esperado do JSON:</h4>
            <pre className="format-example">
{`[
  {
    "position": 0, // 0 para campeão, 1 para #1, etc.
    "id": 123,
    "name": "Nome do Lutador",
    "category": "WeightClass",
    "record": "20-3-0",
    "image_url": "url_da_foto",
    "nickname": "Apelido (opcional)",
    "age": 30,
    "height": "6'0\\\"",
    "weight": "170 lbs",
    "country": "País (opcional)",
    "recent_fights": [...],
    "title_defenses": 0,
    "career_history": [...]
  }
]`}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImportFighters;