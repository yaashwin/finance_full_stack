/**
 * Utility functions for financial calculations
 * Mirrors the Python script logic
 */

import * as XLSX from 'xlsx';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Parse Excel file and extract data from the Base sheet (first sheet)
 * Skips first 2 rows as headers
 */
export const parseExcelData = (workbook) => {
  const firstSheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[firstSheetName];
  
  // Convert to JSON with raw data
  const rawData = XLSX.utils.sheet_to_json(worksheet, { 
    header: 1,
    defval: '',
    raw: true
  });
  
  if (rawData.length < 4) {
    throw new Error('Excel file does not contain enough data rows');
  }
  
  // Row index 2 (0-indexed) contains the actual headers after skipping 2 rows
  const headers = rawData[2].map(h => String(h).trim());
  const dataRows = rawData.slice(3);
  
  // Convert to array of objects
  const data = dataRows
    .filter(row => row.some(cell => cell !== '' && cell !== null && cell !== undefined))
    .map(row => {
      const obj = {};
      headers.forEach((header, index) => {
        if (header) {
          obj[header] = row[index] !== undefined ? row[index] : '';
        }
      });
      return obj;
    });
  
  return data;
};

/**
 * Get unique non-empty values from Practice and Region columns
 */
export const getUniqueValues = (data) => {
  const practiceSet = new Set();
  const regionSet = new Set();
  
  data.forEach(row => {
    const practice = String(row['Practice'] || '').trim();
    const region = String(row['Region'] || '').trim();
    
    if (practice && practice.toLowerCase() !== 'nan') {
      practiceSet.add(practice);
    }
    if (region && region.toLowerCase() !== 'nan') {
      regionSet.add(region);
    }
  });
  
  return { 
    practices: Array.from(practiceSet).sort(),
    regions: Array.from(regionSet).sort()
  };
};

/**
 * Filter data by practice, region, and month
 */
const filterData = (data, practice, region, month) => {
  return data.filter(row => 
    String(row['Practice']).trim() === String(practice).trim() &&
    String(row['Region']).trim() === String(region).trim() &&
    String(row['Month']).trim() === String(month).trim()
  );
};

/**
 * Calculate Net Revenue for a specific month
 */
export const calculateNetRevenue = (data, practice, region, month) => {
  const filtered = filterData(data, practice, region, month);
  
  const netRevenue = filtered.reduce((sum, row) => {
    const value = parseFloat(row['Net REV']) || 0;
    return sum + value;
  }, 0) / 1000;
  
  return netRevenue;
};

/**
 * Calculate COGS for Billable and Bench separately
 */
export const calculateCOGS = (data, practice, region, month) => {
  const filtered = filterData(data, practice, region, month);
  
  // COGS - Billable
  const billableRows = filtered.filter(row => 
    String(row['Billable / Bench']).trim() === 'Billable'
  );
  const cogsBillable = billableRows.reduce((sum, row) => {
    const value = parseFloat(row['COGS w/o Overhead']) || 0;
    return sum + value;
  }, 0) / 1000;
  
  // COGS - Bench
  const benchRows = filtered.filter(row => 
    String(row['Billable / Bench']).trim() === 'Bench'
  );
  const cogsBench = benchRows.reduce((sum, row) => {
    const value = parseFloat(row['COGS w/o Overhead']) || 0;
    return sum + value;
  }, 0) / 1000;
  
  return { cogsBillable, cogsBench };
};

/**
 * Calculate Delivery Overhead (POH)
 */
export const calculateDeliveryOverhead = (data, practice, region, month) => {
  const filtered = filterData(data, practice, region, month);
  
  const deliveryOverhead = filtered.reduce((sum, row) => {
    const value = parseFloat(row['POH']) || 0;
    return sum + value;
  }, 0) / 1000;
  
  return deliveryOverhead;
};

/**
 * Calculate all metrics for all 12 months plus YTD
 */
export const calculateAllMonths = (data, practice, region) => {
  const results = {
    'Net Revenue': {},
    'COGS Billable': {},
    'COGS Bench': {},
    'Total COGS': {},
    'COGS Billable %': {},
    'COGS Bench %': {},
    'Total COGS %': {},
    'Gross Profit': {},
    'Gross Profit %': {},
    'Delivery Overhead': {},
    'Delivery Overhead %': {},
    'Delivery Margin': {},
    'Delivery Margin %': {}
  };
  
  MONTHS.forEach(month => {
    // Net Revenue
    const netRev = calculateNetRevenue(data, practice, region, month);
    results['Net Revenue'][month] = netRev;
    
    // COGS
    const { cogsBillable, cogsBench } = calculateCOGS(data, practice, region, month);
    results['COGS Billable'][month] = cogsBillable;
    results['COGS Bench'][month] = cogsBench;
    const totalCogs = cogsBillable + cogsBench;
    results['Total COGS'][month] = totalCogs;
    
    // COGS Percentages
    if (netRev !== 0) {
      results['COGS Billable %'][month] = (cogsBillable / netRev) * 100;
      results['COGS Bench %'][month] = (cogsBench / netRev) * 100;
      results['Total COGS %'][month] = (totalCogs / netRev) * 100;
    } else {
      results['COGS Billable %'][month] = 0;
      results['COGS Bench %'][month] = 0;
      results['Total COGS %'][month] = 0;
    }
    
    // Gross Profit
    const grossProfit = netRev - totalCogs;
    results['Gross Profit'][month] = grossProfit;
    results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
    // Delivery Overhead
    const deliveryOverhead = calculateDeliveryOverhead(data, practice, region, month);
    results['Delivery Overhead'][month] = deliveryOverhead;
    results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
    // Delivery Margin
    const deliveryMargin = grossProfit - deliveryOverhead;
    results['Delivery Margin'][month] = deliveryMargin;
    results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
  });
  
  // Calculate YTD (Year to Date)
  const sumValues = (obj) => Object.values(obj).reduce((a, b) => a + b, 0);
  
  const ytdNetRev = sumValues(results['Net Revenue']);
  const ytdCogsBillable = sumValues(results['COGS Billable']);
  const ytdCogsBench = sumValues(results['COGS Bench']);
  const ytdTotalCogs = sumValues(results['Total COGS']);
  const ytdGrossProfit = sumValues(results['Gross Profit']);
  const ytdDeliveryOverhead = sumValues(results['Delivery Overhead']);
  const ytdDeliveryMargin = sumValues(results['Delivery Margin']);
  
  results['Net Revenue']['YTD'] = ytdNetRev;
  results['COGS Billable']['YTD'] = ytdCogsBillable;
  results['COGS Bench']['YTD'] = ytdCogsBench;
  results['Total COGS']['YTD'] = ytdTotalCogs;
  results['Gross Profit']['YTD'] = ytdGrossProfit;
  results['Delivery Overhead']['YTD'] = ytdDeliveryOverhead;
  results['Delivery Margin']['YTD'] = ytdDeliveryMargin;
  
  // YTD Percentages
  if (ytdNetRev !== 0) {
    results['COGS Billable %']['YTD'] = (ytdCogsBillable / ytdNetRev) * 100;
    results['COGS Bench %']['YTD'] = (ytdCogsBench / ytdNetRev) * 100;
    results['Total COGS %']['YTD'] = (ytdTotalCogs / ytdNetRev) * 100;
    results['Gross Profit %']['YTD'] = (ytdGrossProfit / ytdNetRev) * 100;
    results['Delivery Overhead %']['YTD'] = (ytdDeliveryOverhead / ytdNetRev) * 100;
    results['Delivery Margin %']['YTD'] = (ytdDeliveryMargin / ytdNetRev) * 100;
  } else {
    results['COGS Billable %']['YTD'] = 0;
    results['COGS Bench %']['YTD'] = 0;
    results['Total COGS %']['YTD'] = 0;
    results['Gross Profit %']['YTD'] = 0;
    results['Delivery Overhead %']['YTD'] = 0;
    results['Delivery Margin %']['YTD'] = 0;
  }
  
  return results;
};

/**
 * Format number: negative in (), zero as -, else normal
 */
export const formatNumber = (value) => {
  if (value === null || value === undefined || value === 0 || isNaN(value)) {
    return '-';
  }
  if (value < 0) {
    return `(${Math.abs(value).toLocaleString('en-US', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })})`;
  }
  return value.toLocaleString('en-US', { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  });
};

/**
 * Format percentage: zero as -, else with % sign
 */
export const formatPercent = (value) => {
  if (value === null || value === undefined || value === 0 || isNaN(value)) {
    return '-';
  }
  if (value < 0) {
    return `(${Math.abs(value).toFixed(1)}%)`;
  }
  return `${value.toFixed(1)}%`;
};

/**
 * Get all Practice-Region combinations
 */
export const getAllCombinations = (practices, regions) => {
  const combinations = [];
  practices.forEach(practice => {
    regions.forEach(region => {
      combinations.push({ practice, region });
    });
  });
  return combinations;
};