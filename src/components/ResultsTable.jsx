import React from 'react';
import { formatNumber, formatPercent } from '../utils/calculations';
import './ResultsTable.css';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'YTD'];

const METRICS = [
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

const ResultsTable = ({ results, practice, region, comboNumber, totalCombos }) => {
  
  const formatValue = (value, type) => {
    if (type === 'percent') {
      return formatPercent(value);
    }
    return formatNumber(value);
  };

  const getCellClass = (value, month) => {
    const classes = [];
    
    // Add YTD class
    if (month === 'YTD') {
      classes.push('ytd-cell');
    }
    
    // Handle null, undefined, NaN, or zero
    if (value === null || value === undefined || isNaN(value) || value === 0) {
      classes.push('cell-zero');
      return classes.join(' ');
    }
    
    // Convert to number
    const numValue = Number(value);
    
    // Add positive or negative class
    if (numValue < 0) {
      classes.push('cell-negative');
    } else {
      classes.push('cell-positive');
    }
    
    return classes.join(' ');
  };

  return (
    <div className="results-table-container">
      <div className="results-header">
        <h3 className="results-title">
          {comboNumber && totalCombos 
            ? `📊 Results [${comboNumber}/${totalCombos}]` 
            : '📊 Results'}
        </h3>
        <div className="results-filters">
          <div className="filter-badge">
            <span className="badge-label">Practice:</span>
            <span className="badge-value">{practice}</span>
          </div>
          <div className="filter-badge">
            <span className="badge-label">Region:</span>
            <span className="badge-value">{region}</span>
          </div>
        </div>
      </div>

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
            {METRICS.map((metric) => (
              <React.Fragment key={metric.key}>
                <tr className={metric.key.includes('%') ? 'percent-row' : ''}>
                  <td className="metric-name">{metric.key}</td>
                  {MONTHS.map(month => {
                    const value = results[metric.key]?.[month];
                    const formattedValue = formatValue(value, metric.type);
                    
                    return (
                      <td 
                        key={month} 
                        className={getCellClass(value, month)}
                      >
                        {formattedValue}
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