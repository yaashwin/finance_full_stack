import React from 'react';
import './FilterSelection.css';

const FilterSelection = ({ 
  practices, 
  regions, 
  selectedPractice, 
  selectedRegion, 
  onPracticeChange, 
  onRegionChange,
  onGenerateReport 
}) => {
  const isValid = selectedPractice && selectedRegion;

  return (
    <div className="filter-selection-container">
      <h3 className="filter-title">Select Filters</h3>
      
      <div className="filter-grid">
        <div className="filter-group">
          <label htmlFor="practice-select">
            Practice
            <span className="column-hint">(Column P)</span>
          </label>
          <select
            id="practice-select"
            value={selectedPractice}
            onChange={(e) => onPracticeChange(e.target.value)}
          >
            <option value="">-- Select Practice --</option>
            {practices.map((practice, index) => (
              <option key={index} value={practice}>
                {practice}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="region-select">
            Region
            <span className="column-hint">(Column S)</span>
          </label>
          <select
            id="region-select"
            value={selectedRegion}
            onChange={(e) => onRegionChange(e.target.value)}
          >
            <option value="">-- Select Region --</option>
            {regions.map((region, index) => (
              <option key={index} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button 
        className={`generate-button ${isValid ? 'active' : 'disabled'}`}
        onClick={onGenerateReport}
        disabled={!isValid}
      >
        <span className="button-icon">📈</span>
        Generate Report
      </button>
    </div>
  );
};

export default FilterSelection;