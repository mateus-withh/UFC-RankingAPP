import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import WeightClassNav from './components/WeightClassNav/WeightClassNav';
import RankingsTable from './components/RankingsTable/RankingsTable';
import ImportFighters from './components/ImportFighters/ImportFighters';
import EditRanking from './components/EditRanking/EditRanking';
import FighterPage from './pages/FighterPage/FIghterPage';
import { initialRankings, weightClasses } from './data/fightersData';
import EventsList from './pages/EventsList/EventsList';
import EventPage from './pages/EventPage/EventPage';
import './App.css';

function HomePage({
  rankingsData,
  activeWeightClass,
  onWeightClassChange,
  showImport,
  setShowImport,
  showEdit,
  setShowEdit,
  onImport,
  onEditSave,
  onResetData
}) {
  const currentFighters = rankingsData
    .filter(fighter => fighter.category === activeWeightClass)
    .sort((a, b) => a.position - b.position);

  return (
    <>
      <div className="controls-bar">
        <button
          className="import-toggle-button"
          onClick={() => setShowImport(!showImport)}
        >
          {showImport ? 'Fechar Importação' : 'Importar Lutadores'}
        </button>

        <button
          className="edit-button"
          onClick={() => setShowEdit(true)}
          disabled={currentFighters.length === 0}
        >
          Editar Ranking
        </button>

        <button
          className="reset-button"
          onClick={onResetData}
        >
          Resetar Dados
        </button>
      </div>

      {showImport && (
        <ImportFighters onImport={onImport} />
      )}

      <WeightClassNav
        weightClasses={weightClasses}
        activeWeightClass={activeWeightClass}
        onWeightClassChange={onWeightClassChange}
      />

      <RankingsTable
        fighters={currentFighters}
        weightClassName={activeWeightClass}
      />

      {showEdit && (
        <EditRanking
          fighters={currentFighters}
          onSave={onEditSave}
          onCancel={() => setShowEdit(false)}
        />
      )}
    </>
  );
}

function App() {
  const [activeWeightClass, setActiveWeightClass] = useState('Welterweight');
  const [rankingsData, setRankingsData] = useState([]);
  const [showImport, setShowImport] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  // Carregar dados do localStorage ao iniciar
  useEffect(() => {
    const savedData = localStorage.getItem('ufcRankingsData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setRankingsData(parsedData);
      } catch (error) {
        console.error('Erro ao carregar dados salvos:', error);
        setRankingsData(initialRankings);
      }
    } else {
      setRankingsData(initialRankings);
    }
  }, []);

  // Salvar dados no localStorage quando mudarem
  useEffect(() => {
    if (rankingsData.length > 0) {
      localStorage.setItem('ufcRankingsData', JSON.stringify(rankingsData));
    }
  }, [rankingsData]);

  const handleImport = (importedData) => {
    const enhancedData = importedData.map(fighter => ({
      recent_fights: [],
      career_history: [],
      title_defenses: 0,
      next_fight: null,
      nickname: '',
      age: 0,
      height: '',
      weight: '',
      country: '',
      fighting_out_of: '',
      ...fighter
    }));

    setRankingsData(enhancedData);
    setShowImport(false);

    if (enhancedData.length > 0) {
      setActiveWeightClass(enhancedData[0].category);
    }
  };

  const handleEditSave = (editedFighters) => {
    const otherFighters = rankingsData.filter(f => f.category !== activeWeightClass);
    const updatedData = [...otherFighters, ...editedFighters];
    setRankingsData(updatedData);
    setShowEdit(false);
  };

  const handleUpdateFighter = (updatedFighter) => {
    console.log('🚀 ATUALIZANDO LUTADOR:', updatedFighter.name, 'ID:', updatedFighter.id);
    console.log('📊 Record:', updatedFighter.record);
    console.log('🥊 Lutas recentes:', updatedFighter.recent_fights?.length);
    console.log('📈 Histórico completo:', updatedFighter.career_history?.length);

    // Usar função de atualização do estado que garante a atualização
    setRankingsData(prevData => {
      const newData = prevData.map(fighter =>
        fighter.id === updatedFighter.id ? updatedFighter : fighter
      );

      console.log('✅ Array atualizado. Total de lutadores:', newData.length);

      // Salvar no localStorage com os novos dados
      localStorage.setItem('ufcRankingsData', JSON.stringify(newData));
      console.log('💾 Dados salvos no localStorage');

      return newData;
    });
  };

  const handleResetData = () => {
    if (window.confirm('Tem certeza que deseja resetar para os dados iniciais?')) {
      setRankingsData(initialRankings);
      setActiveWeightClass('Welterweight');
    }
  };

  return (
    <Router>
      <div className="App">
        <Header />

        <main className="main-content">
          <div className="container">
            <Routes>
              <Route path="/" element={
                <HomePage
                  rankingsData={rankingsData}
                  activeWeightClass={activeWeightClass}
                  onWeightClassChange={setActiveWeightClass}
                  showImport={showImport}
                  setShowImport={setShowImport}
                  showEdit={showEdit}
                  setShowEdit={setShowEdit}
                  onImport={handleImport}
                  onEditSave={handleEditSave}
                  onResetData={handleResetData}
                />
              } />

              <Route
                path="/fighter/:id"
                element={
                  <FighterPage
                    rankingsData={rankingsData}
                    onUpdateFighter={handleUpdateFighter}
                  />
                }
              />

              <Route path="/events" element={<EventsList rankingsData={rankingsData} />} />
              <Route path="/event/:eventName" element={<EventPage rankingsData={rankingsData} />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}



export default App;