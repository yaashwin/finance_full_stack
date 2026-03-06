// // // import React from 'react';
// // // import { formatNumber, formatPercent } from '../utils/calculations';
// // // import './SummaryTable.css';

// // // const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// // // const SUMMARY_METRICS = [
// // //   { key: 'Net Revenue', type: 'number' },
// // //   { key: 'Gross Profit', type: 'number' },
// // //   { key: 'Gross Profit %', type: 'percent' },
// // //   { key: 'Delivery Margin', type: 'number' },
// // //   { key: 'Delivery Margin %', type: 'percent' }
// // // ];

// // // const SummaryTable = ({ 
// // //   results, 
// // //   title, 
// // //   subtitle, 
// // //   includedCombinations, 
// // //   totalRows,
// // //   comboNumber, 
// // //   totalCombos 
// // // }) => {
  
// // //   const formatValue = (value, type) => {
// // //     if (type === 'percent') {
// // //       return formatPercent(value);
// // //     }
// // //     return formatNumber(value);
// // //   };

// // //   const getCellClass = (value, isYTD = false, isAchievement = false) => {
// // //     const classes = [];
    
// // //     if (isYTD) classes.push('ytd-cell');
// // //     if (isAchievement) classes.push('achievement-cell');
    
// // //     if (value === null || value === undefined || isNaN(value) || value === 0) {
// // //       classes.push('cell-zero');
// // //       return classes.join(' ');
// // //     }
    
// // //     const numValue = Number(value);
    
// // //     if (numValue < 0) {
// // //       classes.push('cell-negative');
// // //     } else {
// // //       classes.push('cell-positive');
// // //     }
    
// // //     return classes.join(' ');
// // //   };

// // //   // Calculate Achievement %
// // //   const getAchievementValue = (metricKey) => {
// // //     const ytdValue = results[metricKey]?.['YTD'];
// // //     if (!ytdValue || ytdValue === 0) return 0;
    
// // //     let monthsWithData = 0;
// // //     MONTHS.forEach(month => {
// // //       if (results[metricKey]?.[month] && results[metricKey][month] !== 0) {
// // //         monthsWithData++;
// // //       }
// // //     });
    
// // //     if (monthsWithData === 0) return 0;
    
// // //     const annualizedTarget = (ytdValue / monthsWithData) * 12;
// // //     return (ytdValue / annualizedTarget) * 100;
// // //   };

// // //   return (
// // //     <div className="summary-table-container">
// // //       <div className="summary-header">
// // //         <h3 className="summary-title">
// // //           {comboNumber && totalCombos 
// // //             ? `📊 ${title} [${comboNumber}/${totalCombos}]` 
// // //             : `📊 ${title}`}
// // //         </h3>
// // //         {subtitle && (
// // //           <div className="summary-subtitle">{subtitle}</div>
// // //         )}
        
// // //         {/* Show included combinations for Selective Total */}
// // //         {includedCombinations && includedCombinations.length > 0 && (
// // //           <div className="included-combinations">
// // //             <div className="combinations-header">
// // //               <span className="combinations-icon">📋</span>
// // //               <span>Included Combinations ({includedCombinations.length}):</span>
// // //             </div>
// // //             <div className="combinations-list">
// // //               {includedCombinations.map((combo, index) => (
// // //                 <span key={index} className="combination-badge">{combo}</span>
// // //               ))}
// // //             </div>
// // //             {totalRows && (
// // //               <div className="total-rows-info">
// // //                 Total data rows processed: <strong>{totalRows}</strong>
// // //               </div>
// // //             )}
// // //           </div>
// // //         )}
// // //       </div>

// // //       <div className="table-wrapper">
// // //         <table className="summary-table">
// // //           <thead>
// // //             <tr>
// // //               <th className="metric-header">Metric</th>
// // //               {MONTHS.map(month => (
// // //                 <th key={month}>{month}</th>
// // //               ))}
// // //               <th className="ytd-header">YTD</th>
// // //               <th className="achievement-header">Achievement %</th>
// // //             </tr>
// // //           </thead>
// // //           <tbody>
// // //             {SUMMARY_METRICS.map((metric) => {
// // //               const achievementValue = metric.type === 'percent' 
// // //                 ? results[metric.key]?.['YTD'] || 0
// // //                 : getAchievementValue(metric.key);
              
// // //               return (
// // //                 <tr key={metric.key} className={metric.key.includes('%') ? 'percent-row' : ''}>
// // //                   <td className="metric-name">{metric.key}</td>
// // //                   {MONTHS.map(month => {
// // //                     const value = results[metric.key]?.[month];
// // //                     return (
// // //                       <td 
// // //                         key={month} 
// // //                         className={getCellClass(value)}
// // //                       >
// // //                         {formatValue(value, metric.type)}
// // //                       </td>
// // //                     );
// // //                   })}
// // //                   <td className={getCellClass(results[metric.key]?.['YTD'], true)}>
// // //                     {formatValue(results[metric.key]?.['YTD'], metric.type)}
// // //                   </td>
// // //                   <td className={getCellClass(achievementValue, false, true)}>
// // //                     {formatPercent(achievementValue)}
// // //                   </td>
// // //                 </tr>
// // //               );
// // //             })}
// // //           </tbody>
// // //         </table>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default SummaryTable;
// // import React from 'react';
// // import { formatNumber, formatPercent } from '../utils/calculations';
// // import './SummaryTable.css';

// // const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// // // Full metrics list (for Selective Total)
// // const ALL_METRICS = [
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

// // // Summary-only metrics (for Total mode)
// // const SUMMARY_ONLY_METRICS = [
// //   { key: 'Net Revenue', type: 'number', separator: false },
// //   { key: 'Gross Profit', type: 'number', separator: false },
// //   { key: 'Gross Profit %', type: 'percent', separator: false },
// //   { key: 'Delivery Margin', type: 'number', separator: false },
// //   { key: 'Delivery Margin %', type: 'percent', separator: false }
// // ];

// // const SummaryTable = ({ 
// //   results, 
// //   title, 
// //   subtitle, 
// //   type,
// //   includedCombinations, 
// //   totalRows,
// //   comboNumber, 
// //   totalCombos 
// // }) => {
  
// //   // Choose metrics based on report type
// //   const metricsToDisplay = type === 'selectiveTotal' ? ALL_METRICS : SUMMARY_ONLY_METRICS;
  
// //   // Total columns: Metric + 12 months + YTD + Achievement = 15
// //   const totalColumns = MONTHS.length + 3;

// //   const formatValue = (value, metricType) => {
// //     if (metricType === 'percent') {
// //       return formatPercent(value);
// //     }
// //     return formatNumber(value);
// //   };

// //   const getCellClass = (value, isYTD = false, isAchievement = false) => {
// //     const classes = [];
    
// //     if (isYTD) classes.push('ytd-cell');
// //     if (isAchievement) classes.push('achievement-cell');
    
// //     if (value === null || value === undefined || isNaN(value) || value === 0) {
// //       classes.push('cell-zero');
// //       return classes.join(' ');
// //     }
    
// //     const numValue = Number(value);
    
// //     if (numValue < 0) {
// //       classes.push('cell-negative');
// //     } else {
// //       classes.push('cell-positive');
// //     }
    
// //     return classes.join(' ');
// //   };

// //   // Calculate Achievement %
// //   const getAchievementValue = (metricKey) => {
// //     const ytdValue = results[metricKey]?.['YTD'];
// //     if (!ytdValue || ytdValue === 0) return 0;
    
// //     let monthsWithData = 0;
// //     MONTHS.forEach(month => {
// //       if (results[metricKey]?.[month] && results[metricKey][month] !== 0) {
// //         monthsWithData++;
// //       }
// //     });
    
// //     if (monthsWithData === 0) return 0;
    
// //     const annualizedTarget = (ytdValue / monthsWithData) * 12;
// //     return (ytdValue / annualizedTarget) * 100;
// //   };

// //   return (
// //     <div className="summary-table-container">
// //       <div className="summary-header">
// //         <h3 className="summary-title">
// //           {comboNumber && totalCombos 
// //             ? `📊 ${title} [${comboNumber}/${totalCombos}]` 
// //             : `📊 ${title}`}
// //         </h3>
// //         {subtitle && (
// //           <div className="summary-subtitle">{subtitle}</div>
// //         )}
        
// //         {/* Show report type badge */}
// //         {type && (
// //           <div className="summary-type-badge">
// //             {type === 'selectiveTotal' ? '📄 Full Metrics View' : '📊 Summary View'}
// //           </div>
// //         )}
        
// //         {/* Show included combinations for Selective Total */}
// //         {includedCombinations && includedCombinations.length > 0 && (
// //           <div className="included-combinations">
// //             <div className="combinations-header">
// //               <span className="combinations-icon">📋</span>
// //               <span>Included Combinations ({includedCombinations.length}):</span>
// //             </div>
// //             <div className="combinations-list">
// //               {includedCombinations.map((combo, index) => (
// //                 <span key={index} className="combination-badge">{combo}</span>
// //               ))}
// //             </div>
// //             {totalRows && (
// //               <div className="total-rows-info">
// //                 Total data rows processed: <strong>{totalRows}</strong>
// //               </div>
// //             )}
// //           </div>
// //         )}
// //       </div>

// //       <div className="table-wrapper">
// //         <table className="summary-table">
// //           <thead>
// //             <tr>
// //               <th className="metric-header">Metric</th>
// //               {MONTHS.map(month => (
// //                 <th key={month}>{month}</th>
// //               ))}
// //               <th className="ytd-header">YTD</th>
// //               <th className="achievement-header">Achievement %</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {metricsToDisplay.map((metric) => {
// //               const achievementValue = metric.type === 'percent' 
// //                 ? results[metric.key]?.['YTD'] || 0
// //                 : getAchievementValue(metric.key);
              
// //               return (
// //                 <React.Fragment key={metric.key}>
// //                   <tr className={metric.key.includes('%') ? 'percent-row' : ''}>
// //                     <td className="metric-name">{metric.key}</td>
// //                     {MONTHS.map(month => {
// //                       const value = results[metric.key]?.[month];
// //                       return (
// //                         <td 
// //                           key={month} 
// //                           className={getCellClass(value)}
// //                         >
// //                           {formatValue(value, metric.type)}
// //                         </td>
// //                       );
// //                     })}
// //                     <td className={getCellClass(results[metric.key]?.['YTD'], true)}>
// //                       {formatValue(results[metric.key]?.['YTD'], metric.type)}
// //                     </td>
// //                     <td className={getCellClass(achievementValue, false, true)}>
// //                       {formatPercent(achievementValue)}
// //                     </td>
// //                   </tr>
// //                   {metric.separator && (
// //                     <tr className="separator-row">
// //                       <td colSpan={totalColumns}></td>
// //                     </tr>
// //                   )}
// //                 </React.Fragment>
// //               );
// //             })}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SummaryTable;
// import React from 'react';
// import { formatNumber, formatPercent } from '../utils/calculations';
// import './SummaryTable.css';

// const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// // All 13 metrics with separators (for both Total and Selective Total now)
// const ALL_METRICS = [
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

// const totalColumns = MONTHS.length + 3;

// const SummaryTable = ({ 
//   results, 
//   title, 
//   subtitle, 
//   type,
//   includedCombinations, 
//   totalRows,
//   comboNumber, 
//   totalCombos 
// }) => {

//   const formatValue = (value, metricType) => {
//     if (metricType === 'percent') {
//       return formatPercent(value);
//     }
//     return formatNumber(value);
//   };

//   const getCellClass = (value, isYTD = false, isAchievement = false) => {
//     const classes = [];
    
//     if (isYTD) classes.push('ytd-cell');
//     if (isAchievement) classes.push('achievement-cell');
    
//     if (value === null || value === undefined || isNaN(value) || value === 0) {
//       classes.push('cell-zero');
//       return classes.join(' ');
//     }
    
//     const numValue = Number(value);
    
//     if (numValue < 0) {
//       classes.push('cell-negative');
//     } else {
//       classes.push('cell-positive');
//     }
    
//     return classes.join(' ');
//   };

//   const getAchievementValue = (metricKey) => {
//     const ytdValue = results[metricKey]?.['YTD'];
//     if (!ytdValue || ytdValue === 0) return 0;
    
//     let monthsWithData = 0;
//     MONTHS.forEach(month => {
//       if (results[metricKey]?.[month] && results[metricKey][month] !== 0) {
//         monthsWithData++;
//       }
//     });
    
//     if (monthsWithData === 0) return 0;
    
//     const annualizedTarget = (ytdValue / monthsWithData) * 12;
//     return (ytdValue / annualizedTarget) * 100;
//   };

//   return (
//     <div className="summary-table-container">
//       <div className="summary-header">
//         <h3 className="summary-title">
//           {comboNumber && totalCombos 
//             ? `📊 ${title} [${comboNumber}/${totalCombos}]` 
//             : `📊 ${title}`}
//         </h3>
//         {subtitle && (
//           <div className="summary-subtitle">{subtitle}</div>
//         )}
        
//         {type && (
//           <div className={`summary-type-badge ${type === 'selectiveTotal' ? 'full-metrics' : 'total-metrics'}`}>
//             {type === 'selectiveTotal' ? '📄 Full Metrics (Filtered)' : '📄 Full Metrics (All Data)'}
//           </div>
//         )}
        
//         {includedCombinations && includedCombinations.length > 0 && (
//           <div className="included-combinations">
//             <div className="combinations-header">
//               <span className="combinations-icon">📋</span>
//               <span>Included Combinations ({includedCombinations.length}):</span>
//             </div>
//             <div className="combinations-list">
//               {includedCombinations.map((combo, index) => (
//                 <span key={index} className="combination-badge">{combo}</span>
//               ))}
//             </div>
//             {totalRows && (
//               <div className="total-rows-info">
//                 Total data rows processed: <strong>{totalRows}</strong>
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       <div className="table-wrapper">
//         <table className="summary-table">
//           <thead>
//             <tr>
//               <th className="metric-header">Metric</th>
//               {MONTHS.map(month => (
//                 <th key={month}>{month}</th>
//               ))}
//               <th className="ytd-header">YTD</th>
//               <th className="achievement-header">Achievement %</th>
//             </tr>
//           </thead>
//           <tbody>
//             {ALL_METRICS.map((metric) => {
//               const achievementValue = metric.type === 'percent' 
//                 ? results[metric.key]?.['YTD'] || 0
//                 : getAchievementValue(metric.key);
              
//               return (
//                 <React.Fragment key={metric.key}>
//                   <tr className={metric.key.includes('%') ? 'percent-row' : ''}>
//                     <td className="metric-name">{metric.key}</td>
//                     {MONTHS.map(month => {
//                       const value = results[metric.key]?.[month];
//                       return (
//                         <td 
//                           key={month} 
//                           className={getCellClass(value)}
//                         >
//                           {formatValue(value, metric.type)}
//                         </td>
//                       );
//                     })}
//                     <td className={getCellClass(results[metric.key]?.['YTD'], true)}>
//                       {formatValue(results[metric.key]?.['YTD'], metric.type)}
//                     </td>
//                     <td className={getCellClass(achievementValue, false, true)}>
//                       {formatPercent(achievementValue)}
//                     </td>
//                   </tr>
//                   {metric.separator && (
//                     <tr className="separator-row">
//                       <td colSpan={totalColumns}></td>
//                     </tr>
//                   )}
//                 </React.Fragment>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default SummaryTable;
import React from 'react';
import { formatNumber, formatPercent } from '../utils/calculations';
import './SummaryTable.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Core metrics (always shown)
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

// Optional metrics (shown only if data exists)
const OPTIONAL_METRICS = [
  { key: 'DOH', type: 'number', separator: false },
  { key: 'DOH %', type: 'percent', separator: true },
  { key: 'DM', type: 'number', separator: false },
  { key: 'DM %', type: 'percent', separator: false }
];

const SummaryTable = ({ 
  results, 
  title, 
  subtitle, 
  type,
  includedCombinations, 
  totalRows,
  comboNumber, 
  totalCombos 
}) => {

  // Build metrics list: core + any optional that exist in results
  const getActiveMetrics = () => {
    const metrics = [...CORE_METRICS];
    
    OPTIONAL_METRICS.forEach(metric => {
      if (results[metric.key]) {
        metrics.push(metric);
      }
    });
    
    // Add separator before optional section if any optional metrics exist
    if (metrics.length > CORE_METRICS.length) {
      const lastCoreIndex = CORE_METRICS.length - 1;
      metrics[lastCoreIndex] = { ...metrics[lastCoreIndex], separator: true };
    }
    
    return metrics;
  };

  const activeMetrics = getActiveMetrics();
  const totalColumns = MONTHS.length + 3;

  const formatValue = (value, metricType) => {
    if (metricType === 'percent') return formatPercent(value);
    return formatNumber(value);
  };

  const getCellClass = (value, isYTD = false, isAchievement = false) => {
    const classes = [];
    if (isYTD) classes.push('ytd-cell');
    if (isAchievement) classes.push('achievement-cell');
    if (value === null || value === undefined || isNaN(value) || value === 0) {
      classes.push('cell-zero');
      return classes.join(' ');
    }
    const numValue = Number(value);
    if (numValue < 0) classes.push('cell-negative');
    else classes.push('cell-positive');
    return classes.join(' ');
  };

  const getAchievementValue = (metricKey) => {
    const ytdValue = results[metricKey]?.['YTD'];
    if (!ytdValue || ytdValue === 0) return 0;
    let monthsWithData = 0;
    MONTHS.forEach(month => {
      if (results[metricKey]?.[month] && results[metricKey][month] !== 0) {
        monthsWithData++;
      }
    });
    if (monthsWithData === 0) return 0;
    const annualizedTarget = (ytdValue / monthsWithData) * 12;
    return (ytdValue / annualizedTarget) * 100;
  };

  return (
    <div className="summary-table-container">
      <div className="summary-header">
        <h3 className="summary-title">
          {comboNumber && totalCombos 
            ? `📊 ${title} [${comboNumber}/${totalCombos}]` 
            : `📊 ${title}`}
        </h3>
        {subtitle && (
          <div className="summary-subtitle">{subtitle}</div>
        )}
        
        {type && (
          <div className={`summary-type-badge ${type === 'selectiveTotal' ? 'full-metrics' : 'total-metrics'}`}>
            {type === 'selectiveTotal' ? '📄 Full Metrics (Filtered)' : '📄 Full Metrics (All Data)'}
          </div>
        )}
        
        {includedCombinations && includedCombinations.length > 0 && (
          <div className="included-combinations">
            <div className="combinations-header">
              <span className="combinations-icon">📋</span>
              <span>Included Combinations ({includedCombinations.length}):</span>
            </div>
            <div className="combinations-list">
              {includedCombinations.map((combo, index) => (
                <span key={index} className="combination-badge">{combo}</span>
              ))}
            </div>
            {totalRows && (
              <div className="total-rows-info">
                Total data rows processed: <strong>{totalRows}</strong>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="table-wrapper">
        <table className="summary-table">
          <thead>
            <tr>
              <th className="metric-header">Metric</th>
              {MONTHS.map(month => (
                <th key={month}>{month}</th>
              ))}
              <th className="ytd-header">YTD</th>
              <th className="achievement-header">Achievement %</th>
            </tr>
          </thead>
          <tbody>
            {activeMetrics.map((metric) => {
              const achievementValue = metric.type === 'percent' 
                ? results[metric.key]?.['YTD'] || 0
                : getAchievementValue(metric.key);
              
              return (
                <React.Fragment key={metric.key}>
                  <tr className={metric.key.includes('%') ? 'percent-row' : ''}>
                    <td className="metric-name">{metric.key}</td>
                    {MONTHS.map(month => {
                      const value = results[metric.key]?.[month];
                      return (
                        <td key={month} className={getCellClass(value)}>
                          {formatValue(value, metric.type)}
                        </td>
                      );
                    })}
                    <td className={getCellClass(results[metric.key]?.['YTD'], true)}>
                      {formatValue(results[metric.key]?.['YTD'], metric.type)}
                    </td>
                    <td className={getCellClass(achievementValue, false, true)}>
                      {formatPercent(achievementValue)}
                    </td>
                  </tr>
                  {metric.separator && (
                    <tr className="separator-row">
                      <td colSpan={totalColumns}></td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SummaryTable;