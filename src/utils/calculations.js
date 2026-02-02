// import * as XLSX from 'xlsx';

// const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// // Store column mappings globally after parsing
// let columnMappings = {
//   practice: 'Practice',
//   region: 'Region',
//   month: 'Month',
//   netRev: 'Net REV',
//   cogsWithoutOverhead: 'COGS w/o Overhead',
//   billableBench: 'Billable / Bench',
//   poh: 'POH'
// };

// /**
//  * Parse Excel file and extract data from the Base sheet (first sheet)
//  */
// export const parseExcelData = (workbook) => {
//   const firstSheetName = workbook.SheetNames[0];
//   const worksheet = workbook.Sheets[firstSheetName];
  
//   const rawData = XLSX.utils.sheet_to_json(worksheet, { 
//     header: 1,
//     defval: '',
//     raw: true
//   });
  
//   console.log('=== DEBUG: Excel File Analysis ===');
//   console.log('Sheet name:', firstSheetName);
//   console.log('Total rows:', rawData.length);
  
//   // Show first 5 rows
//   console.log('First 5 rows of data:');
//   for (let i = 0; i < Math.min(5, rawData.length); i++) {
//     console.log(`Row ${i}:`, rawData[i]);
//   }
  
//   if (rawData.length < 3) {
//     throw new Error('Excel file does not contain enough data rows');
//   }
  
//   // Find the header row (look for 'Practice' or 'Region')
//   let headerRowIndex = -1;
//   for (let i = 0; i < Math.min(10, rawData.length); i++) {
//     const row = rawData[i];
//     if (row && Array.isArray(row)) {
//       const rowStrings = row.map(cell => String(cell || '').trim().toLowerCase());
//       if (rowStrings.includes('practice') || rowStrings.includes('region')) {
//         headerRowIndex = i;
//         console.log(`Found header row at index ${i}`);
//         break;
//       }
//     }
//   }
  
//   if (headerRowIndex === -1) {
//     headerRowIndex = 1; // Based on your file structure
//     console.log(`Using default header row index 1`);
//   }
  
//   const headers = rawData[headerRowIndex].map(h => String(h || '').trim());
//   console.log('Headers found:', headers);
  
//   // Update column mappings based on actual headers
//   headers.forEach(header => {
//     const headerLower = header.toLowerCase();
//     if (headerLower === 'practice') columnMappings.practice = header;
//     if (headerLower === 'region') columnMappings.region = header;
//     if (headerLower === 'month') columnMappings.month = header;
//     if (headerLower === 'net rev' || headerLower === 'net_rev') columnMappings.netRev = header;
//     if (headerLower.includes('cogs') && headerLower.includes('overhead')) columnMappings.cogsWithoutOverhead = header;
//     if (headerLower.includes('billable')) columnMappings.billableBench = header;
//     if (headerLower === 'poh') columnMappings.poh = header;
//   });
  
//   console.log('Column mappings:', columnMappings);
  
//   const dataRows = rawData.slice(headerRowIndex + 1);
  
//   // Convert to array of objects
//   const data = dataRows
//     .filter(row => row && row.some(cell => cell !== '' && cell !== null && cell !== undefined))
//     .map(row => {
//       const obj = {};
//       headers.forEach((header, index) => {
//         if (header) {
//           obj[header] = row[index] !== undefined ? row[index] : '';
//         }
//       });
//       return obj;
//     });
  
//   console.log(`Parsed data objects: ${data.length}`);
  
//   // Show sample data with key columns
//   if (data.length > 0) {
//     console.log('Sample data (first 3 rows with key columns):');
//     data.slice(0, 3).forEach((row, i) => {
//       console.log(`Row ${i}:`, {
//         Practice: row[columnMappings.practice],
//         Region: row[columnMappings.region],
//         Month: row[columnMappings.month],
//         'Net REV': row[columnMappings.netRev],
//         'COGS w/o Overhead': row[columnMappings.cogsWithoutOverhead],
//         'Billable / Bench': row[columnMappings.billableBench],
//         'POH': row[columnMappings.poh]
//       });
//     });
//   }
  
//   // Show unique Month values to verify
//   const uniqueMonths = [...new Set(data.map(row => row[columnMappings.month]))];
//   console.log('Unique Month values in data:', uniqueMonths);
  
//   console.log('=== END DEBUG ===');
  
//   return data;
// };

// /**
//  * Get unique non-empty values from Practice and Region columns
//  */
// export const getUniqueValues = (data) => {
//   if (!data || data.length === 0) {
//     return { practices: [], regions: [] };
//   }
  
//   const practiceSet = new Set();
//   const regionSet = new Set();
  
//   data.forEach(row => {
//     const practice = String(row[columnMappings.practice] || '').trim();
//     const region = String(row[columnMappings.region] || '').trim();
    
//     if (practice && practice.toLowerCase() !== 'nan' && practice !== '') {
//       practiceSet.add(practice);
//     }
//     if (region && region.toLowerCase() !== 'nan' && region !== '') {
//       regionSet.add(region);
//     }
//   });
  
//   return { 
//     practices: Array.from(practiceSet).sort(),
//     regions: Array.from(regionSet).sort()
//   };
// };

// /**
//  * Filter data by practice, region, and month
//  */
// const filterData = (data, practice, region, month) => {
//   const filtered = data.filter(row => {
//     const rowPractice = String(row[columnMappings.practice] || '').trim();
//     const rowRegion = String(row[columnMappings.region] || '').trim();
//     const rowMonth = String(row[columnMappings.month] || '').trim();
    
//     return rowPractice === practice && rowRegion === region && rowMonth === month;
//   });
  
//   return filtered;
// };

// /**
//  * Calculate Net Revenue for a specific month
//  */
// export const calculateNetRevenue = (data, practice, region, month) => {
//   const filtered = filterData(data, practice, region, month);
  
//   const netRevenue = filtered.reduce((sum, row) => {
//     const rawValue = row[columnMappings.netRev];
//     const value = parseFloat(rawValue) || 0;
//     return sum + value;
//   }, 0) / 1000;
  
//   return netRevenue;
// };

// /**
//  * Calculate COGS for Billable and Bench separately
//  */
// export const calculateCOGS = (data, practice, region, month) => {
//   const filtered = filterData(data, practice, region, month);
  
//   // COGS - Billable
//   const billableRows = filtered.filter(row => {
//     const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
//     return val === 'billable';
//   });
  
//   const cogsBillable = billableRows.reduce((sum, row) => {
//     const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
//     return sum + value;
//   }, 0) / 1000;
  
//   // COGS - Bench
//   const benchRows = filtered.filter(row => {
//     const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
//     return val === 'bench';
//   });
  
//   const cogsBench = benchRows.reduce((sum, row) => {
//     const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
//     return sum + value;
//   }, 0) / 1000;
  
//   return { cogsBillable, cogsBench };
// };

// /**
//  * Calculate Delivery Overhead (POH)
//  */
// export const calculateDeliveryOverhead = (data, practice, region, month) => {
//   const filtered = filterData(data, practice, region, month);
  
//   const deliveryOverhead = filtered.reduce((sum, row) => {
//     const value = parseFloat(row[columnMappings.poh]) || 0;
//     return sum + value;
//   }, 0) / 1000;
  
//   return deliveryOverhead;
// };

// /**
//  * Calculate all metrics for all 12 months plus YTD
//  */
// export const calculateAllMonths = (data, practice, region) => {
//   console.log('=== CALCULATING FOR ===');
//   console.log('Practice:', practice);
//   console.log('Region:', region);
  
//   // Debug: Check what data matches this practice/region combination
//   const matchingRows = data.filter(row => {
//     const rowPractice = String(row[columnMappings.practice] || '').trim();
//     const rowRegion = String(row[columnMappings.region] || '').trim();
//     return rowPractice === practice && rowRegion === region;
//   });
  
//   console.log(`Total matching rows for Practice="${practice}" AND Region="${region}":`, matchingRows.length);
  
//   if (matchingRows.length > 0) {
//     console.log('Sample matching rows:');
//     matchingRows.slice(0, 3).forEach((row, i) => {
//       console.log(`  Row ${i}:`, {
//         Month: row[columnMappings.month],
//         'Net REV': row[columnMappings.netRev],
//         'COGS': row[columnMappings.cogsWithoutOverhead],
//         'Billable/Bench': row[columnMappings.billableBench],
//         'POH': row[columnMappings.poh]
//       });
//     });
    
//     // Show month distribution
//     const monthCounts = {};
//     matchingRows.forEach(row => {
//       const month = row[columnMappings.month];
//       monthCounts[month] = (monthCounts[month] || 0) + 1;
//     });
//     console.log('Rows per month:', monthCounts);
//   } else {
//     console.log('⚠️ NO MATCHING ROWS FOUND!');
//     console.log('This might be because:');
//     console.log('1. Practice and Region combination does not exist in data');
//     console.log('2. There are extra spaces or case differences');
    
//     // Show available practice/region combinations
//     const availableCombos = new Set();
//     data.forEach(row => {
//       const p = String(row[columnMappings.practice] || '').trim();
//       const r = String(row[columnMappings.region] || '').trim();
//       if (p && r) {
//         availableCombos.add(`${p} | ${r}`);
//       }
//     });
//     console.log('Available Practice | Region combinations:');
//     Array.from(availableCombos).slice(0, 10).forEach(combo => console.log(`  - ${combo}`));
//   }
  
//   const results = {
//     'Net Revenue': {},
//     'COGS Billable': {},
//     'COGS Bench': {},
//     'Total COGS': {},
//     'COGS Billable %': {},
//     'COGS Bench %': {},
//     'Total COGS %': {},
//     'Gross Profit': {},
//     'Gross Profit %': {},
//     'Delivery Overhead': {},
//     'Delivery Overhead %': {},
//     'Delivery Margin': {},
//     'Delivery Margin %': {}
//   };
  
//   MONTHS.forEach(month => {
//     const netRev = calculateNetRevenue(data, practice, region, month);
//     results['Net Revenue'][month] = netRev;
    
//     const { cogsBillable, cogsBench } = calculateCOGS(data, practice, region, month);
//     results['COGS Billable'][month] = cogsBillable;
//     results['COGS Bench'][month] = cogsBench;
//     const totalCogs = cogsBillable + cogsBench;
//     results['Total COGS'][month] = totalCogs;
    
//     if (netRev !== 0) {
//       results['COGS Billable %'][month] = (cogsBillable / netRev) * 100;
//       results['COGS Bench %'][month] = (cogsBench / netRev) * 100;
//       results['Total COGS %'][month] = (totalCogs / netRev) * 100;
//     } else {
//       results['COGS Billable %'][month] = 0;
//       results['COGS Bench %'][month] = 0;
//       results['Total COGS %'][month] = 0;
//     }
    
//     const grossProfit = netRev - totalCogs;
//     results['Gross Profit'][month] = grossProfit;
//     results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
//     const deliveryOverhead = calculateDeliveryOverhead(data, practice, region, month);
//     results['Delivery Overhead'][month] = deliveryOverhead;
//     results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
//     const deliveryMargin = grossProfit - deliveryOverhead;
//     results['Delivery Margin'][month] = deliveryMargin;
//     results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
//   });
  
//   // Calculate YTD
//   const sumValues = (obj) => Object.values(obj).reduce((a, b) => a + b, 0);
  
//   const ytdNetRev = sumValues(results['Net Revenue']);
//   const ytdCogsBillable = sumValues(results['COGS Billable']);
//   const ytdCogsBench = sumValues(results['COGS Bench']);
//   const ytdTotalCogs = sumValues(results['Total COGS']);
//   const ytdGrossProfit = sumValues(results['Gross Profit']);
//   const ytdDeliveryOverhead = sumValues(results['Delivery Overhead']);
//   const ytdDeliveryMargin = sumValues(results['Delivery Margin']);
  
//   results['Net Revenue']['YTD'] = ytdNetRev;
//   results['COGS Billable']['YTD'] = ytdCogsBillable;
//   results['COGS Bench']['YTD'] = ytdCogsBench;
//   results['Total COGS']['YTD'] = ytdTotalCogs;
//   results['Gross Profit']['YTD'] = ytdGrossProfit;
//   results['Delivery Overhead']['YTD'] = ytdDeliveryOverhead;
//   results['Delivery Margin']['YTD'] = ytdDeliveryMargin;
  
//   if (ytdNetRev !== 0) {
//     results['COGS Billable %']['YTD'] = (ytdCogsBillable / ytdNetRev) * 100;
//     results['COGS Bench %']['YTD'] = (ytdCogsBench / ytdNetRev) * 100;
//     results['Total COGS %']['YTD'] = (ytdTotalCogs / ytdNetRev) * 100;
//     results['Gross Profit %']['YTD'] = (ytdGrossProfit / ytdNetRev) * 100;
//     results['Delivery Overhead %']['YTD'] = (ytdDeliveryOverhead / ytdNetRev) * 100;
//     results['Delivery Margin %']['YTD'] = (ytdDeliveryMargin / ytdNetRev) * 100;
//   } else {
//     results['COGS Billable %']['YTD'] = 0;
//     results['COGS Bench %']['YTD'] = 0;
//     results['Total COGS %']['YTD'] = 0;
//     results['Gross Profit %']['YTD'] = 0;
//     results['Delivery Overhead %']['YTD'] = 0;
//     results['Delivery Margin %']['YTD'] = 0;
//   }
  
//   console.log('Calculated Results (YTD Summary):');
//   console.log('  Net Revenue YTD:', ytdNetRev);
//   console.log('  Total COGS YTD:', ytdTotalCogs);
//   console.log('  Gross Profit YTD:', ytdGrossProfit);
//   console.log('=== END CALCULATION ===');
  
//   return results;
// };

// /**
//  * Format number: negative in (), zero as -, else normal
//  */
// export const formatNumber = (value) => {
//   if (value === null || value === undefined || value === 0 || isNaN(value)) {
//     return '-';
//   }
//   if (value < 0) {
//     return `(${Math.abs(value).toLocaleString('en-US', { 
//       minimumFractionDigits: 2, 
//       maximumFractionDigits: 2 
//     })})`;
//   }
//   return value.toLocaleString('en-US', { 
//     minimumFractionDigits: 2, 
//     maximumFractionDigits: 2 
//   });
// };

// /**
//  * Format percentage: zero as -, else with % sign
//  */
// export const formatPercent = (value) => {
//   if (value === null || value === undefined || value === 0 || isNaN(value)) {
//     return '-';
//   }
//   if (value < 0) {
//     return `(${Math.abs(value).toFixed(1)}%)`;
//   }
//   return `${value.toFixed(1)}%`;
// };

// /**
//  * Get all Practice-Region combinations
//  */
// export const getAllCombinations = (practices, regions) => {
//   const combinations = [];
//   practices.forEach(practice => {
//     regions.forEach(region => {
//       combinations.push({ practice, region });
//     });
//   });
//   return combinations;
// };
/**
 * Utility functions for financial calculations
 * Mirrors the Python script logic
 */

import * as XLSX from 'xlsx';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Store column mappings globally after parsing
let columnMappings = {
  practice: 'Practice',
  region: 'Region',
  month: 'Month',
  netRev: 'Net REV',
  cogsWithoutOverhead: 'COGS w/o Overhead',
  billableBench: 'Billable / Bench',
  poh: 'POH'
};

/**
 * Parse Excel file and extract data from the Base sheet (first sheet)
 */
export const parseExcelData = (workbook) => {
  const firstSheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[firstSheetName];
  
  const rawData = XLSX.utils.sheet_to_json(worksheet, { 
    header: 1,
    defval: '',
    raw: true
  });
  
  console.log('=== DEBUG: Excel File Analysis ===');
  console.log('Sheet name:', firstSheetName);
  console.log('Total rows:', rawData.length);
  
  // Show first 5 rows
  console.log('First 5 rows of data:');
  for (let i = 0; i < Math.min(5, rawData.length); i++) {
    console.log(`Row ${i}:`, rawData[i]);
  }
  
  if (rawData.length < 3) {
    throw new Error('Excel file does not contain enough data rows');
  }
  
  // Find the header row (look for 'Practice' or 'Region')
  let headerRowIndex = -1;
  for (let i = 0; i < Math.min(10, rawData.length); i++) {
    const row = rawData[i];
    if (row && Array.isArray(row)) {
      const rowStrings = row.map(cell => String(cell || '').trim().toLowerCase());
      if (rowStrings.includes('practice') || rowStrings.includes('region')) {
        headerRowIndex = i;
        console.log(`Found header row at index ${i}`);
        break;
      }
    }
  }
  
  if (headerRowIndex === -1) {
    headerRowIndex = 1;
    console.log(`Using default header row index 1`);
  }
  
  const headers = rawData[headerRowIndex].map(h => String(h || '').trim());
  console.log('Headers found:', headers);
  
  // Update column mappings based on actual headers
  headers.forEach(header => {
    const headerLower = header.toLowerCase();
    if (headerLower === 'practice') columnMappings.practice = header;
    if (headerLower === 'region') columnMappings.region = header;
    if (headerLower === 'month') columnMappings.month = header;
    if (headerLower === 'net rev' || headerLower === 'net_rev') columnMappings.netRev = header;
    if (headerLower.includes('cogs') && headerLower.includes('overhead')) columnMappings.cogsWithoutOverhead = header;
    if (headerLower.includes('billable')) columnMappings.billableBench = header;
    if (headerLower === 'poh') columnMappings.poh = header;
  });
  
  console.log('Column mappings:', columnMappings);
  
  const dataRows = rawData.slice(headerRowIndex + 1);
  
  // Convert to array of objects
  const data = dataRows
    .filter(row => row && row.some(cell => cell !== '' && cell !== null && cell !== undefined))
    .map(row => {
      const obj = {};
      headers.forEach((header, index) => {
        if (header) {
          obj[header] = row[index] !== undefined ? row[index] : '';
        }
      });
      return obj;
    });
  
  console.log(`Parsed data objects: ${data.length}`);
  
  // Show sample data with key columns
  if (data.length > 0) {
    console.log('Sample data (first 3 rows with key columns):');
    data.slice(0, 3).forEach((row, i) => {
      console.log(`Row ${i}:`, {
        Practice: row[columnMappings.practice],
        Region: row[columnMappings.region],
        Month: row[columnMappings.month],
        'Net REV': row[columnMappings.netRev],
        'COGS w/o Overhead': row[columnMappings.cogsWithoutOverhead],
        'Billable / Bench': row[columnMappings.billableBench],
        'POH': row[columnMappings.poh]
      });
    });
  }
  
  // Show unique Month values to verify
  const uniqueMonths = [...new Set(data.map(row => row[columnMappings.month]))];
  console.log('Unique Month values in data:', uniqueMonths);
  
  console.log('=== END DEBUG ===');
  
  return data;
};

/**
 * Get unique non-empty values from Practice and Region columns
 */
export const getUniqueValues = (data) => {
  if (!data || data.length === 0) {
    return { practices: [], regions: [] };
  }
  
  const practiceSet = new Set();
  const regionSet = new Set();
  
  data.forEach(row => {
    const practice = String(row[columnMappings.practice] || '').trim();
    const region = String(row[columnMappings.region] || '').trim();
    
    if (practice && practice.toLowerCase() !== 'nan' && practice !== '') {
      practiceSet.add(practice);
    }
    if (region && region.toLowerCase() !== 'nan' && region !== '') {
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
  const filtered = data.filter(row => {
    const rowPractice = String(row[columnMappings.practice] || '').trim();
    const rowRegion = String(row[columnMappings.region] || '').trim();
    const rowMonth = String(row[columnMappings.month] || '').trim();
    
    return rowPractice === practice && rowRegion === region && rowMonth === month;
  });
  
  return filtered;
};

/**
 * Calculate Net Revenue for a specific month
 */
export const calculateNetRevenue = (data, practice, region, month) => {
  const filtered = filterData(data, practice, region, month);
  
  const netRevenue = filtered.reduce((sum, row) => {
    const rawValue = row[columnMappings.netRev];
    const value = parseFloat(rawValue) || 0;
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
  const billableRows = filtered.filter(row => {
    const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
    return val === 'billable';
  });
  
  const cogsBillable = billableRows.reduce((sum, row) => {
    const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
    return sum + value;
  }, 0) / 1000;
  
  // COGS - Bench
  const benchRows = filtered.filter(row => {
    const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
    return val === 'bench';
  });
  
  const cogsBench = benchRows.reduce((sum, row) => {
    const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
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
    const value = parseFloat(row[columnMappings.poh]) || 0;
    return sum + value;
  }, 0) / 1000;
  
  return deliveryOverhead;
};

/**
 * Calculate all metrics for all 12 months plus YTD
 */
export const calculateAllMonths = (data, practice, region) => {
  console.log('=== CALCULATING FOR ===');
  console.log('Practice:', practice);
  console.log('Region:', region);
  
  // Debug: Check what data matches this practice/region combination
  const matchingRows = data.filter(row => {
    const rowPractice = String(row[columnMappings.practice] || '').trim();
    const rowRegion = String(row[columnMappings.region] || '').trim();
    return rowPractice === practice && rowRegion === region;
  });
  
  console.log(`Total matching rows for Practice="${practice}" AND Region="${region}":`, matchingRows.length);
  
  if (matchingRows.length > 0) {
    console.log('Sample matching rows:');
    matchingRows.slice(0, 3).forEach((row, i) => {
      console.log(`  Row ${i}:`, {
        Month: row[columnMappings.month],
        'Net REV': row[columnMappings.netRev],
        'COGS': row[columnMappings.cogsWithoutOverhead],
        'Billable/Bench': row[columnMappings.billableBench],
        'POH': row[columnMappings.poh]
      });
    });
    
    // Show month distribution
    const monthCounts = {};
    matchingRows.forEach(row => {
      const month = row[columnMappings.month];
      monthCounts[month] = (monthCounts[month] || 0) + 1;
    });
    console.log('Rows per month:', monthCounts);
  } else {
    console.log('⚠️ NO MATCHING ROWS FOUND!');
    console.log('This might be because:');
    console.log('1. Practice and Region combination does not exist in data');
    console.log('2. There are extra spaces or case differences');
    
    // Show available practice/region combinations
    const availableCombos = new Set();
    data.forEach(row => {
      const p = String(row[columnMappings.practice] || '').trim();
      const r = String(row[columnMappings.region] || '').trim();
      if (p && r) {
        availableCombos.add(`${p} | ${r}`);
      }
    });
    console.log('Available Practice | Region combinations:');
    Array.from(availableCombos).slice(0, 10).forEach(combo => console.log(`  - ${combo}`));
  }
  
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
    const netRev = calculateNetRevenue(data, practice, region, month);
    results['Net Revenue'][month] = netRev;
    
    const { cogsBillable, cogsBench } = calculateCOGS(data, practice, region, month);
    results['COGS Billable'][month] = cogsBillable;
    results['COGS Bench'][month] = cogsBench;
    const totalCogs = cogsBillable + cogsBench;
    results['Total COGS'][month] = totalCogs;
    
    if (netRev !== 0) {
      results['COGS Billable %'][month] = (cogsBillable / netRev) * 100;
      results['COGS Bench %'][month] = (cogsBench / netRev) * 100;
      results['Total COGS %'][month] = (totalCogs / netRev) * 100;
    } else {
      results['COGS Billable %'][month] = 0;
      results['COGS Bench %'][month] = 0;
      results['Total COGS %'][month] = 0;
    }
    
    const grossProfit = netRev - totalCogs;
    results['Gross Profit'][month] = grossProfit;
    results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
    const deliveryOverhead = calculateDeliveryOverhead(data, practice, region, month);
    results['Delivery Overhead'][month] = deliveryOverhead;
    results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
    const deliveryMargin = grossProfit - deliveryOverhead;
    results['Delivery Margin'][month] = deliveryMargin;
    results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
  });
  
  // Calculate YTD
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
  
  console.log('Calculated Results (YTD Summary):');
  console.log('  Net Revenue YTD:', ytdNetRev);
  console.log('  Total COGS YTD:', ytdTotalCogs);
  console.log('  Gross Profit YTD:', ytdGrossProfit);
  console.log('=== END CALCULATION ===');
  
  return results;
};

/**
 * Format number: zero as -, else show as-is with proper formatting
 * Negative values shown with minus sign (e.g., -1,234.56)
 */
export const formatNumber = (value) => {
  // Handle null, undefined, NaN
  if (value === null || value === undefined || isNaN(value)) {
    return '-';
  }
  
  // Convert to number in case it's a string
  const numValue = Number(value);
  
  // Handle zero (use small threshold for floating point)
  if (Math.abs(numValue) < 0.001) {
    return '-';
  }
  
  // Format with commas and 2 decimal places (negative sign will be included automatically)
  return numValue.toLocaleString('en-US', { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  });
};

/**
 * Format percentage: zero as -, else show as-is with % sign
 * Negative values shown with minus sign (e.g., -12.3%)
 */
export const formatPercent = (value) => {
  // Handle null, undefined, NaN
  if (value === null || value === undefined || isNaN(value)) {
    return '-';
  }
  
  // Convert to number in case it's a string
  const numValue = Number(value);
  
  // Handle zero (use small threshold for floating point)
  if (Math.abs(numValue) < 0.01) {
    return '-';
  }
  
  // Format with 1 decimal place and % sign (negative sign included automatically)
  return `${numValue.toFixed(1)}%`;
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