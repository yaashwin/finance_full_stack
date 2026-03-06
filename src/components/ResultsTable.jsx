// // import React from 'react';
// // import { formatNumber, formatPercent } from '../utils/calculations';
// // import './ResultsTable.css';

// // const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'YTD'];

// // const METRICS = [
// //   { key: 'Net Revenue', type: 'number', separator: true },
// //   { key: 'COGS Billable', type: 'number', separator: false },
// //   { key: 'COGS Bench', type: 'number', separator: false },
// //   { key: 'Total COGS', type: 'number', separator: true },
// //   { key: 'COGS Billable %', type: 'percent', separator: false },
// //   { key: 'COGS Bench %', type: 'percent', separator: false },
// //   { key: 'Total COGS %', type: 'percent', separator: true },
// //   { key: 'Gross Profit', type: 'number', separator: false },
// //   { key: 'Gross Profit %', type: 'percent', separator: true },
// //   { key: 'Delivery Overhead', type: 'number', separator: false },
// //   { key: 'Delivery Overhead %', type: 'percent', separator: true },
// //   { key: 'Delivery Margin', type: 'number', separator: false },
// //   { key: 'Delivery Margin %', type: 'percent', separator: false }
// // ];

// // const ResultsTable = ({ results, practice, region, comboNumber, totalCombos }) => {
  
// //   const formatValue = (value, type) => {
// //     if (type === 'percent') {
// //       return formatPercent(value);
// //     }
// //     return formatNumber(value);
// //   };

// //   const getCellClass = (value, month) => {
// //     const classes = [];
    
// //     // Add YTD class
// //     if (month === 'YTD') {
// //       classes.push('ytd-cell');
// //     }
    
// //     // Handle null, undefined, NaN, or zero
// //     if (value === null || value === undefined || isNaN(value) || value === 0) {
// //       classes.push('cell-zero');
// //       return classes.join(' ');
// //     }
    
// //     // Convert to number
// //     const numValue = Number(value);
    
// //     // Add positive or negative class
// //     if (numValue < 0) {
// //       classes.push('cell-negative');
// //     } else {
// //       classes.push('cell-positive');
// //     }
    
// //     return classes.join(' ');
// //   };

// //   return (
// //     <div className="results-table-container">
// //       <div className="results-header">
// //         <h3 className="results-title">
// //           {comboNumber && totalCombos 
// //             ? `📊 Results [${comboNumber}/${totalCombos}]` 
// //             : '📊 Results'}
// //         </h3>
// //         <div className="results-filters">
// //           <div className="filter-badge">
// //             <span className="badge-label">Practice:</span>
// //             <span className="badge-value">{practice}</span>
// //           </div>
// //           <div className="filter-badge">
// //             <span className="badge-label">Region:</span>
// //             <span className="badge-value">{region}</span>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="table-wrapper">
// //         <table className="results-table">
// //           <thead>
// //             <tr>
// //               <th className="metric-header">Metric</th>
// //               {MONTHS.map(month => (
// //                 <th key={month} className={month === 'YTD' ? 'ytd-header' : ''}>
// //                   {month}
// //                 </th>
// //               ))}
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {METRICS.map((metric) => (
// //               <React.Fragment key={metric.key}>
// //                 <tr className={metric.key.includes('%') ? 'percent-row' : ''}>
// //                   <td className="metric-name">{metric.key}</td>
// //                   {MONTHS.map(month => {
// //                     const value = results[metric.key]?.[month];
// //                     const formattedValue = formatValue(value, metric.type);
                    
// //                     return (
// //                       <td 
// //                         key={month} 
// //                         className={getCellClass(value, month)}
// //                       >
// //                         {formattedValue}
// //                       </td>
// //                     );
// //                   })}
// //                 </tr>
// //                 {metric.separator && (
// //                   <tr className="separator-row">
// //                     <td colSpan={14}></td>
// //                   </tr>
// //                 )}
// //               </React.Fragment>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // };

// // export default ResultsTable;
// import React from 'react';
// import { formatNumber, formatPercent } from '../utils/calculations';
// import './ResultsTable.css';

// const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'YTD'];

// // Core metrics (always shown)
// const CORE_METRICS = [
//   { key: 'Net Revenue', type: 'number', separator: true },
//   { key: 'COGS Billable', type: 'number', separator: false },
//   { key: 'COGS Bench', type: 'number', separator: false },
//   { key: 'Total COGS', type: 'number', separator: true },
//   { key: 'COGS Billable %', type: 'percent', separator: false },
//   { key: 'COGS Bench %', type: 'percent', separator: false },
//   { key: 'Total COGS %', type: 'percent', separator: true },
//   { key: 'Gross Profit', type: 'number', separator: false },
//   { key: 'Gross Profit %', type: 'percent', separator: true },
//   { key: 'Delivery Overhead', type: 'number', separator: false },
//   { key: 'Delivery Overhead %', type: 'percent', separator: true },
//   { key: 'Delivery Margin', type: 'number', separator: false },
//   { key: 'Delivery Margin %', type: 'percent', separator: false }
// ];

// // Optional metrics (shown only if data exists)
// const OPTIONAL_METRICS = [
//   { key: 'DOH', type: 'number', separator: false },
//   { key: 'DOH %', type: 'percent', separator: true },
//   { key: 'DM', type: 'number', separator: false },
//   { key: 'DM %', type: 'percent', separator: false }
// ];

// const ResultsTable = ({ results, practice, region, comboNumber, totalCombos }) => {
  
//   // Build metrics list: core + any optional that exist in results
//   const getActiveMetrics = () => {
//     const metrics = [...CORE_METRICS];
    
//     // Check if optional metrics exist in results
//     OPTIONAL_METRICS.forEach(metric => {
//       if (results[metric.key]) {
//         metrics.push(metric);
//       }
//     });
    
//     // Fix last separator: remove separator from the last core metric
//     // if optional metrics are added after it
//     if (metrics.length > CORE_METRICS.length) {
//       // Add separator before optional section
//       const lastCoreIndex = CORE_METRICS.length - 1;
//       metrics[lastCoreIndex] = { ...metrics[lastCoreIndex], separator: true };
//     }
    
//     return metrics;
//   };

//   const activeMetrics = getActiveMetrics();

//   const formatValue = (value, type) => {
//     if (type === 'percent') return formatPercent(value);
//     return formatNumber(value);
//   };

//   const getCellClass = (value, month) => {
//     const classes = [];
//     if (month === 'YTD') classes.push('ytd-cell');
//     if (value === null || value === undefined || isNaN(value) || value === 0) {
//       classes.push('cell-zero');
//       return classes.join(' ');
//     }
//     const numValue = Number(value);
//     if (numValue < 0) classes.push('cell-negative');
//     else classes.push('cell-positive');
//     return classes.join(' ');
//   };

//   return (
//     <div className="results-table-container">
//       <div className="results-header">
//         <h3 className="results-title">
//           {comboNumber && totalCombos 
//             ? `📊 Results [${comboNumber}/${totalCombos}]` 
//             : '📊 Results'}
//         </h3>
//         <div className="results-filters">
//           <div className="filter-badge">
//             <span className="badge-label">Practice:</span>
//             <span className="badge-value">{practice}</span>
//           </div>
//           <div className="filter-badge">
//             <span className="badge-label">Region:</span>
//             <span className="badge-value">{region}</span>
//           </div>
//         </div>
//       </div>

//       <div className="table-wrapper">
//         <table className="results-table">
//           <thead>
//             <tr>
//               <th className="metric-header">Metric</th>
//               {MONTHS.map(month => (
//                 <th key={month} className={month === 'YTD' ? 'ytd-header' : ''}>
//                   {month}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody>
//             {activeMetrics.map((metric) => (
//               <React.Fragment key={metric.key}>
//                 <tr className={metric.key.includes('%') ? 'percent-row' : ''}>
//                   <td className="metric-name">{metric.key}</td>
//                   {MONTHS.map(month => {
//                     const value = results[metric.key]?.[month];
//                     return (
//                       <td key={month} className={getCellClass(value, month)}>
//                         {formatValue(value, metric.type)}
//                       </td>
//                     );
//                   })}
//                 </tr>
//                 {metric.separator && (
//                   <tr className="separator-row">
//                     <td colSpan={14}></td>
//                   </tr>
//                 )}
//               </React.Fragment>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default ResultsTable;
import React from 'react';
import { formatNumber, formatPercent } from '../utils/calculations';
import './ResultsTable.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'YTD'];

const CORE_METRICS = [
  { key: 'Net Revenue', type: 'number', separator: true },
  { key: 'COGS Billable', type: 'number', separator: false },
  { key: 'COGS Bench', type: 'number', separator: false },
  { key: 'Total COGS', type: 'number', separator: true },
  { key: 'COGS Billable %', type: 'percent', separator: false },
  { key: 'COGS Bench %', type: 'percent', separator: false },
  { key: 'Total COGS %', type: 'percent', separator: true },
  { key: 'Gross Profit', type: 'number', separator: false },
  { key: 'Gross Profit %', type: 'percent', separator: true },
  { key: 'Delivery Overhead', type: 'number', separator: false },
  { key: 'Delivery Overhead %', type: 'percent', separator: true },
  { key: 'Delivery Margin', type: 'number', separator: false },
  { key: 'Delivery Margin %', type: 'percent', separator: false }
];

const OPTIONAL_METRICS = [
  { key: 'DOH', type: 'number', separator: false },
  { key: 'DOH %', type: 'percent', separator: true },
  { key: 'DM', type: 'number', separator: false },
  { key: 'DM %', type: 'percent', separator: false }
];

const ResultsTable = ({ 
  results, 
  practice, 
  region, 
  isCumulative,
  includedCombinations,
  totalRows,
  comboNumber, 
  totalCombos 
}) => {
  
  const getActiveMetrics = () => {
    const metrics = [...CORE_METRICS];
    OPTIONAL_METRICS.forEach(metric => {
      if (results[metric.key]) {
        metrics.push(metric);
      }
    });
    if (metrics.length > CORE_METRICS.length) {
      const lastCoreIndex = CORE_METRICS.length - 1;
      metrics[lastCoreIndex] = { ...metrics[lastCoreIndex], separator: true };
    }
    return metrics;
  };

  const activeMetrics = getActiveMetrics();

  const formatValue = (value, type) => {
    if (type === 'percent') return formatPercent(value);
    return formatNumber(value);
  };

  const getCellClass = (value, month) => {
    const classes = [];
    if (month === 'YTD') classes.push('ytd-cell');
    if (value === null || value === undefined || isNaN(value) || value === 0) {
      classes.push('cell-zero');
      return classes.join(' ');
    }
    const numValue = Number(value);
    if (numValue < 0) classes.push('cell-negative');
    else classes.push('cell-positive');
    return classes.join(' ');
  };

  return (
    <div className="results-table-container">
      <div className="results-header">
        <h3 className="results-title">
          {comboNumber && totalCombos 
            ? `📊 Results [${comboNumber}/${totalCombos}]` 
            : '📊 Results'}
          {isCumulative && <span className="cumulative-tag">Cumulative</span>}
        </h3>
        <div className="results-filters">
          <div className={`filter-badge ${!isCumulative ? '' : 'cumulative-badge'}`}>
            <span className="badge-label">Practice:</span>
            <span className="badge-value">{practice}</span>
          </div>
          <div className={`filter-badge ${!isCumulative ? '' : 'cumulative-badge'}`}>
            <span className="badge-label">Region:</span>
            <span className="badge-value">{region}</span>
          </div>
        </div>
      </div>

      {/* Show included combinations for cumulative reports */}
      {isCumulative && includedCombinations && includedCombinations.length > 0 && (
        <div className="cumulative-info">
          <div className="cumulative-info-header">
            <span className="cumulative-info-icon">📋</span>
            <span>Combined data from {includedCombinations.length} combination(s):</span>
          </div>
          <div className="cumulative-combinations-list">
            {includedCombinations.map((combo, index) => (
              <span key={index} className="cumulative-combo-badge">{combo}</span>
            ))}
          </div>
          {totalRows && (
            <div className="cumulative-rows-info">
              Total rows processed: <strong>{totalRows}</strong>
            </div>
          )}
        </div>
      )}

      <div className="table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th className="metric-header">Metric</th>
              {MONTHS.map(month => (
                <th key={month} className={month === 'YTD' ? 'ytd-header' : ''}>
                  {month}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {activeMetrics.map((metric) => (
              <React.Fragment key={metric.key}>
                <tr className={metric.key.includes('%') ? 'percent-row' : ''}>
                  <td className="metric-name">{metric.key}</td>
                  {MONTHS.map(month => {
                    const value = results[metric.key]?.[month];
                    return (
                      <td key={month} className={getCellClass(value, month)}>
                        {formatValue(value, metric.type)}
                      </td>
                    );
                  })}
                </tr>
                {metric.separator && (
                  <tr className="separator-row">
                    <td colSpan={14}></td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultsTable;