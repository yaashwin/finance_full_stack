import React from 'react';
import { formatNumber, formatPercent } from '../utils/calculations';
import './SummaryTable.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const SUMMARY_METRICS = [
  { key: 'Net Revenue', type: 'number' },
  { key: 'Gross Profit', type: 'number' },
  { key: 'Gross Profit %', type: 'percent' },
  { key: 'Delivery Margin', type: 'number' },
  { key: 'Delivery Margin %', type: 'percent' }
];

const SummaryTable = ({ 
  results, 
  title, 
  subtitle, 
  includedCombinations, 
  totalRows,
  comboNumber, 
  totalCombos 
}) => {
  
  const formatValue = (value, type) => {
    if (type === 'percent') {
      return formatPercent(value);
    }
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
    
    if (numValue < 0) {
      classes.push('cell-negative');
    } else {
      classes.push('cell-positive');
    }
    
    return classes.join(' ');
  };

  // Calculate Achievement %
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
        
        {/* Show included combinations for Selective Total */}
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
            {SUMMARY_METRICS.map((metric) => {
              const achievementValue = metric.type === 'percent' 
                ? results[metric.key]?.['YTD'] || 0
                : getAchievementValue(metric.key);
              
              return (
                <tr key={metric.key} className={metric.key.includes('%') ? 'percent-row' : ''}>
                  <td className="metric-name">{metric.key}</td>
                  {MONTHS.map(month => {
                    const value = results[metric.key]?.[month];
                    return (
                      <td 
                        key={month} 
                        className={getCellClass(value)}
                      >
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
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SummaryTable;