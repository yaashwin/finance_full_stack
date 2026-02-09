// import React from 'react';
// import './ModeSelection.css';

// const ModeSelection = ({ selectedMode, onModeChange }) => {
//   return (
//     <div className="mode-selection-container">
//       <h3 className="mode-title">Select Mode</h3>
//       <div className="mode-options">
//         <div
//           className={`mode-card ${selectedMode === 'selective' ? 'active' : ''}`}
//           onClick={() => onModeChange('selective')}
//         >
//           <div className="mode-icon">🎯</div>
//           <div className="mode-content">
//             <h4>Selective</h4>
//             <p>Choose specific Practice and Region combination</p>
//           </div>
//           <div className="mode-radio">
//             <div className={`radio-circle ${selectedMode === 'selective' ? 'checked' : ''}`}>
//               {selectedMode === 'selective' && <div className="radio-dot"></div>}
//             </div>
//           </div>
//         </div>
        
//         <div
//           className={`mode-card ${selectedMode === 'collective' ? 'active' : ''}`}
//           onClick={() => onModeChange('collective')}
//         >
//           <div className="mode-icon">📊</div>
//           <div className="mode-content">
//             <h4>Collective</h4>
//             <p>Generate reports for ALL Practice-Region combinations</p>
//           </div>
//           <div className="mode-radio">
//             <div className={`radio-circle ${selectedMode === 'collective' ? 'checked' : ''}`}>
//               {selectedMode === 'collective' && <div className="radio-dot"></div>}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ModeSelection;
import React from 'react';
import './ModeSelection.css';

const ModeSelection = ({ selectedMode, onModeChange }) => {
  return (
    <div className="mode-selection-container">
      <h3 className="mode-title">Select Report Type</h3>
      <div className="mode-options">
        {/* Option 1: Selective */}
        <div
          className={`mode-card ${selectedMode === 'selective' ? 'active' : ''}`}
          onClick={() => onModeChange('selective')}
        >
          <div className="mode-icon">🎯</div>
          <div className="mode-content">
            <h4>Selective</h4>
            <p>Choose specific Practice and/or Region - Full detailed report</p>
          </div>
          <div className="mode-radio">
            <div className={`radio-circle ${selectedMode === 'selective' ? 'checked' : ''}`}>
              {selectedMode === 'selective' && <div className="radio-dot"></div>}
            </div>
          </div>
        </div>
        
        {/* Option 2: Collective */}
        <div
          className={`mode-card ${selectedMode === 'collective' ? 'active' : ''}`}
          onClick={() => onModeChange('collective')}
        >
          <div className="mode-icon">📋</div>
          <div className="mode-content">
            <h4>Collective</h4>
            <p>Generate full reports for ALL Practice-Region combinations</p>
          </div>
          <div className="mode-radio">
            <div className={`radio-circle ${selectedMode === 'collective' ? 'checked' : ''}`}>
              {selectedMode === 'collective' && <div className="radio-dot"></div>}
            </div>
          </div>
        </div>

        {/* Option 3: Total */}
        <div
          className={`mode-card ${selectedMode === 'total' ? 'active' : ''}`}
          onClick={() => onModeChange('total')}
        >
          <div className="mode-icon">📊</div>
          <div className="mode-content">
            <h4>Total</h4>
            <p>Overall net total of ALL data - Summary view</p>
          </div>
          <div className="mode-radio">
            <div className={`radio-circle ${selectedMode === 'total' ? 'checked' : ''}`}>
              {selectedMode === 'total' && <div className="radio-dot"></div>}
            </div>
          </div>
        </div>
        
        {/* Option 4: Selective Total */}
        <div
          className={`mode-card ${selectedMode === 'selectiveTotal' ? 'active' : ''}`}
          onClick={() => onModeChange('selectiveTotal')}
        >
          <div className="mode-icon">🔍</div>
          <div className="mode-content">
            <h4>Selective Total</h4>
            <p>Filter by Practice and/or Region - Summary view</p>
          </div>
          <div className="mode-radio">
            <div className={`radio-circle ${selectedMode === 'selectiveTotal' ? 'checked' : ''}`}>
              {selectedMode === 'selectiveTotal' && <div className="radio-dot"></div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModeSelection;