import React from 'react';
import './ModeSelection.css';

const ModeSelection = ({ selectedMode, onModeChange }) => {
  return (
    <div className="mode-selection-container">
      <h3 className="mode-title">Select Mode</h3>
      <div className="mode-options">
        <div
          className={`mode-card ${selectedMode === 'selective' ? 'active' : ''}`}
          onClick={() => onModeChange('selective')}
        >
          <div className="mode-icon">🎯</div>
          <div className="mode-content">
            <h4>Selective</h4>
            <p>Choose specific Practice and Region combination</p>
          </div>
          <div className="mode-radio">
            <div className={`radio-circle ${selectedMode === 'selective' ? 'checked' : ''}`}>
              {selectedMode === 'selective' && <div className="radio-dot"></div>}
            </div>
          </div>
        </div>
        
        <div
          className={`mode-card ${selectedMode === 'collective' ? 'active' : ''}`}
          onClick={() => onModeChange('collective')}
        >
          <div className="mode-icon">📊</div>
          <div className="mode-content">
            <h4>Collective</h4>
            <p>Generate reports for ALL Practice-Region combinations</p>
          </div>
          <div className="mode-radio">
            <div className={`radio-circle ${selectedMode === 'collective' ? 'checked' : ''}`}>
              {selectedMode === 'collective' && <div className="radio-dot"></div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModeSelection;