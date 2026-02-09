// import React from 'react';
// import './FilterSelection.css';

// const FilterSelection = ({ 
//   practices, 
//   regions, 
//   selectedPractice, 
//   selectedRegion, 
//   onPracticeChange, 
//   onRegionChange,
//   onGenerateReport 
// }) => {
//   const isValid = selectedPractice && selectedRegion;

//   return (
//     <div className="filter-selection-container">
//       <h3 className="filter-title">Select Filters</h3>
      
//       <div className="filter-grid">
//         <div className="filter-group">
//           <label htmlFor="practice-select">
//             Practice
//             <span className="column-hint">(Column P)</span>
//           </label>
//           <select
//             id="practice-select"
//             value={selectedPractice}
//             onChange={(e) => onPracticeChange(e.target.value)}
//           >
//             <option value="">-- Select Practice --</option>
//             {practices.map((practice, index) => (
//               <option key={index} value={practice}>
//                 {practice}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="filter-group">
//           <label htmlFor="region-select">
//             Region
//             <span className="column-hint">(Column S)</span>
//           </label>
//           <select
//             id="region-select"
//             value={selectedRegion}
//             onChange={(e) => onRegionChange(e.target.value)}
//           >
//             <option value="">-- Select Region --</option>
//             {regions.map((region, index) => (
//               <option key={index} value={region}>
//                 {region}
//               </option>
//             ))}
//           </select>
//         </div>
//       </div>

//       <button 
//         className={`generate-button ${isValid ? 'active' : 'disabled'}`}
//         onClick={onGenerateReport}
//         disabled={!isValid}
//       >
//         <span className="button-icon">📈</span>
//         Generate Report
//       </button>
//     </div>
//   );
// };

// export default FilterSelection;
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
  // Valid if at least one filter is selected
  const isValid = selectedPractice || selectedRegion;

  // Generate helper text based on selection
  const getHelperText = () => {
    if (!selectedPractice && !selectedRegion) {
      return "Select at least one filter (Practice or Region)";
    }
    if (selectedPractice && !selectedRegion) {
      return `Will generate reports for "${selectedPractice}" across ALL regions`;
    }
    if (!selectedPractice && selectedRegion) {
      return `Will generate reports for ALL practices in "${selectedRegion}"`;
    }
    return `Will generate report for "${selectedPractice}" in "${selectedRegion}"`;
  };

  return (
    <div className="filter-selection-container">
      <h3 className="filter-title">Select Filters</h3>
      <p className="filter-subtitle">Select Practice, Region, or both to filter the data</p>
      
      <div className="filter-grid">
        <div className="filter-group">
          <label htmlFor="practice-select">
            Practice
            <span className="column-hint">(Column P)</span>
            <span className="optional-badge">Optional</span>
          </label>
          <select
            id="practice-select"
            value={selectedPractice}
            onChange={(e) => onPracticeChange(e.target.value)}
          >
            <option value="">-- All Practices --</option>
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
            <span className="optional-badge">Optional</span>
          </label>
          <select
            id="region-select"
            value={selectedRegion}
            onChange={(e) => onRegionChange(e.target.value)}
          >
            <option value="">-- All Regions --</option>
            {regions.map((region, index) => (
              <option key={index} value={region}>
                {region}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="filter-helper-text">
        <span className="helper-icon">{isValid ? 'ℹ️' : '⚠️'}</span>
        <span>{getHelperText()}</span>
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