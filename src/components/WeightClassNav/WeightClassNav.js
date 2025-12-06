import React from 'react';
import './WeightClassNav.css';

const WeightClassNav = ({ weightClasses, activeWeightClass, onWeightClassChange }) => {
  return (
    <nav className="weight-class-nav">
      <div className="nav-container">
        <h3 className="nav-title">Divisões</h3>
        <div className="weight-class-buttons">
          {weightClasses.map((weightClass) => (
            <button
              key={weightClass.id}
              className={`weight-class-button ${
                activeWeightClass === weightClass.name ? 'active' : ''
              }`}
              onClick={() => onWeightClassChange(weightClass.name)}
            >
              <span className="weight-class-name">{weightClass.name}</span>
              <span className="weight-class-limit">{weightClass.limit}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default WeightClassNav;