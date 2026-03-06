// // // import * as XLSX from 'xlsx';

// // // const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// // // // Store column mappings globally after parsing
// // // let columnMappings = {
// // //   practice: 'Practice',
// // //   region: 'Region',
// // //   month: 'Month',
// // //   netRev: 'Net REV',
// // //   cogsWithoutOverhead: 'COGS w/o Overhead',
// // //   billableBench: 'Billable / Bench',
// // //   poh: 'POH'
// // // };

// // // /**
// // //  * Parse Excel file and extract data from the Base sheet (first sheet)
// // //  */
// // // export const parseExcelData = (workbook) => {
// // //   const firstSheetName = workbook.SheetNames[0];
// // //   const worksheet = workbook.Sheets[firstSheetName];
  
// // //   const rawData = XLSX.utils.sheet_to_json(worksheet, { 
// // //     header: 1,
// // //     defval: '',
// // //     raw: true
// // //   });
  
// // //   console.log('=== DEBUG: Excel File Analysis ===');
// // //   console.log('Sheet name:', firstSheetName);
// // //   console.log('Total rows:', rawData.length);
  
// // //   // Show first 5 rows
// // //   console.log('First 5 rows of data:');
// // //   for (let i = 0; i < Math.min(5, rawData.length); i++) {
// // //     console.log(`Row ${i}:`, rawData[i]);
// // //   }
  
// // //   if (rawData.length < 3) {
// // //     throw new Error('Excel file does not contain enough data rows');
// // //   }
  
// // //   // Find the header row (look for 'Practice' or 'Region')
// // //   let headerRowIndex = -1;
// // //   for (let i = 0; i < Math.min(10, rawData.length); i++) {
// // //     const row = rawData[i];
// // //     if (row && Array.isArray(row)) {
// // //       const rowStrings = row.map(cell => String(cell || '').trim().toLowerCase());
// // //       if (rowStrings.includes('practice') || rowStrings.includes('region')) {
// // //         headerRowIndex = i;
// // //         console.log(`Found header row at index ${i}`);
// // //         break;
// // //       }
// // //     }
// // //   }
  
// // //   if (headerRowIndex === -1) {
// // //     headerRowIndex = 1;
// // //     console.log(`Using default header row index 1`);
// // //   }
  
// // //   const headers = rawData[headerRowIndex].map(h => String(h || '').trim());
// // //   console.log('Headers found:', headers);
  
// // //   // Update column mappings based on actual headers
// // //   headers.forEach(header => {
// // //     const headerLower = header.toLowerCase();
// // //     if (headerLower === 'practice') columnMappings.practice = header;
// // //     if (headerLower === 'region') columnMappings.region = header;
// // //     if (headerLower === 'month') columnMappings.month = header;
// // //     if (headerLower === 'net rev' || headerLower === 'net_rev') columnMappings.netRev = header;
// // //     if (headerLower.includes('cogs') && headerLower.includes('overhead')) columnMappings.cogsWithoutOverhead = header;
// // //     if (headerLower.includes('billable')) columnMappings.billableBench = header;
// // //     if (headerLower === 'poh') columnMappings.poh = header;
// // //   });
  
// // //   console.log('Column mappings:', columnMappings);
  
// // //   const dataRows = rawData.slice(headerRowIndex + 1);
  
// // //   // Convert to array of objects
// // //   const data = dataRows
// // //     .filter(row => row && row.some(cell => cell !== '' && cell !== null && cell !== undefined))
// // //     .map(row => {
// // //       const obj = {};
// // //       headers.forEach((header, index) => {
// // //         if (header) {
// // //           obj[header] = row[index] !== undefined ? row[index] : '';
// // //         }
// // //       });
// // //       return obj;
// // //     });
  
// // //   console.log(`Parsed data objects: ${data.length}`);
  
// // //   // Show sample data with key columns
// // //   if (data.length > 0) {
// // //     console.log('Sample data (first 3 rows with key columns):');
// // //     data.slice(0, 3).forEach((row, i) => {
// // //       console.log(`Row ${i}:`, {
// // //         Practice: row[columnMappings.practice],
// // //         Region: row[columnMappings.region],
// // //         Month: row[columnMappings.month],
// // //         'Net REV': row[columnMappings.netRev],
// // //         'COGS w/o Overhead': row[columnMappings.cogsWithoutOverhead],
// // //         'Billable / Bench': row[columnMappings.billableBench],
// // //         'POH': row[columnMappings.poh]
// // //       });
// // //     });
// // //   }
  
// // //   // Show unique Month values to verify
// // //   const uniqueMonths = [...new Set(data.map(row => row[columnMappings.month]))];
// // //   console.log('Unique Month values in data:', uniqueMonths);
  
// // //   console.log('=== END DEBUG ===');
  
// // //   return data;
// // // };

// // // /**
// // //  * Get unique non-empty values from Practice and Region columns
// // //  */
// // // export const getUniqueValues = (data) => {
// // //   if (!data || data.length === 0) {
// // //     return { practices: [], regions: [] };
// // //   }
  
// // //   const practiceSet = new Set();
// // //   const regionSet = new Set();
  
// // //   data.forEach(row => {
// // //     const practice = String(row[columnMappings.practice] || '').trim();
// // //     const region = String(row[columnMappings.region] || '').trim();
    
// // //     if (practice && practice.toLowerCase() !== 'nan' && practice !== '') {
// // //       practiceSet.add(practice);
// // //     }
// // //     if (region && region.toLowerCase() !== 'nan' && region !== '') {
// // //       regionSet.add(region);
// // //     }
// // //   });
  
// // //   return { 
// // //     practices: Array.from(practiceSet).sort(),
// // //     regions: Array.from(regionSet).sort()
// // //   };
// // // };

// // // /**
// // //  * Get valid Practice-Region combinations based on partial selection
// // //  */
// // // export const getFilteredCombinations = (data, selectedPractice, selectedRegion) => {
// // //   if (!data || data.length === 0) {
// // //     return [];
// // //   }
  
// // //   const combinationsSet = new Set();
  
// // //   data.forEach(row => {
// // //     const practice = String(row[columnMappings.practice] || '').trim();
// // //     const region = String(row[columnMappings.region] || '').trim();
    
// // //     if (!practice || !region || practice.toLowerCase() === 'nan' || region.toLowerCase() === 'nan') {
// // //       return;
// // //     }
    
// // //     let matches = false;
    
// // //     if (selectedPractice && selectedRegion) {
// // //       matches = practice === selectedPractice && region === selectedRegion;
// // //     } else if (selectedPractice && !selectedRegion) {
// // //       matches = practice === selectedPractice;
// // //     } else if (!selectedPractice && selectedRegion) {
// // //       matches = region === selectedRegion;
// // //     }
    
// // //     if (matches) {
// // //       combinationsSet.add(JSON.stringify({ practice, region }));
// // //     }
// // //   });
  
// // //   const combinations = Array.from(combinationsSet).map(str => JSON.parse(str));
  
// // //   combinations.sort((a, b) => {
// // //     if (a.practice !== b.practice) {
// // //       return a.practice.localeCompare(b.practice);
// // //     }
// // //     return a.region.localeCompare(b.region);
// // //   });
  
// // //   console.log('=== FILTERED COMBINATIONS ===');
// // //   console.log('Selected Practice:', selectedPractice || '(All)');
// // //   console.log('Selected Region:', selectedRegion || '(All)');
// // //   console.log('Found combinations:', combinations.length);
// // //   combinations.forEach((combo, i) => {
// // //     console.log(`  ${i + 1}. Practice: "${combo.practice}" | Region: "${combo.region}"`);
// // //   });
// // //   console.log('=== END COMBINATIONS ===');
  
// // //   return combinations;
// // // };

// // // /**
// // //  * Filter data by practice, region, and month
// // //  */
// // // const filterData = (data, practice, region, month) => {
// // //   const filtered = data.filter(row => {
// // //     const rowPractice = String(row[columnMappings.practice] || '').trim();
// // //     const rowRegion = String(row[columnMappings.region] || '').trim();
// // //     const rowMonth = String(row[columnMappings.month] || '').trim();
    
// // //     return rowPractice === practice && rowRegion === region && rowMonth === month;
// // //   });
  
// // //   return filtered;
// // // };

// // // /**
// // //  * Filter data by month only (for total calculations)
// // //  */
// // // const filterDataByMonth = (data, month) => {
// // //   const filtered = data.filter(row => {
// // //     const rowMonth = String(row[columnMappings.month] || '').trim();
// // //     return rowMonth === month;
// // //   });
  
// // //   return filtered;
// // // };

// // // /**
// // //  * Calculate Net Revenue for a specific month
// // //  */
// // // export const calculateNetRevenue = (data, practice, region, month) => {
// // //   const filtered = filterData(data, practice, region, month);
  
// // //   const netRevenue = filtered.reduce((sum, row) => {
// // //     const rawValue = row[columnMappings.netRev];
// // //     const value = parseFloat(rawValue) || 0;
// // //     return sum + value;
// // //   }, 0) / 1000;
  
// // //   return netRevenue;
// // // };

// // // /**
// // //  * Calculate COGS for Billable and Bench separately
// // //  */
// // // export const calculateCOGS = (data, practice, region, month) => {
// // //   const filtered = filterData(data, practice, region, month);
  
// // //   const billableRows = filtered.filter(row => {
// // //     const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
// // //     return val === 'billable';
// // //   });
  
// // //   const cogsBillable = billableRows.reduce((sum, row) => {
// // //     const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
// // //     return sum + value;
// // //   }, 0) / 1000;
  
// // //   const benchRows = filtered.filter(row => {
// // //     const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
// // //     return val === 'bench';
// // //   });
  
// // //   const cogsBench = benchRows.reduce((sum, row) => {
// // //     const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
// // //     return sum + value;
// // //   }, 0) / 1000;
  
// // //   return { cogsBillable, cogsBench };
// // // };

// // // /**
// // //  * Calculate Delivery Overhead (POH)
// // //  */
// // // export const calculateDeliveryOverhead = (data, practice, region, month) => {
// // //   const filtered = filterData(data, practice, region, month);
  
// // //   const deliveryOverhead = filtered.reduce((sum, row) => {
// // //     const value = parseFloat(row[columnMappings.poh]) || 0;
// // //     return sum + value;
// // //   }, 0) / 1000;
  
// // //   return deliveryOverhead;
// // // };

// // // /**
// // //  * Calculate all metrics for all 12 months plus YTD (Full Report)
// // //  */
// // // export const calculateAllMonths = (data, practice, region) => {
// // //   console.log('=== CALCULATING FOR ===');
// // //   console.log('Practice:', practice);
// // //   console.log('Region:', region);
  
// // //   const matchingRows = data.filter(row => {
// // //     const rowPractice = String(row[columnMappings.practice] || '').trim();
// // //     const rowRegion = String(row[columnMappings.region] || '').trim();
// // //     return rowPractice === practice && rowRegion === region;
// // //   });
  
// // //   console.log(`Total matching rows for Practice="${practice}" AND Region="${region}":`, matchingRows.length);
  
// // //   if (matchingRows.length > 0) {
// // //     const monthCounts = {};
// // //     matchingRows.forEach(row => {
// // //       const month = row[columnMappings.month];
// // //       monthCounts[month] = (monthCounts[month] || 0) + 1;
// // //     });
// // //     console.log('Rows per month:', monthCounts);
// // //   }
  
// // //   const results = {
// // //     'Net Revenue': {},
// // //     'COGS Billable': {},
// // //     'COGS Bench': {},
// // //     'Total COGS': {},
// // //     'COGS Billable %': {},
// // //     'COGS Bench %': {},
// // //     'Total COGS %': {},
// // //     'Gross Profit': {},
// // //     'Gross Profit %': {},
// // //     'Delivery Overhead': {},
// // //     'Delivery Overhead %': {},
// // //     'Delivery Margin': {},
// // //     'Delivery Margin %': {}
// // //   };
  
// // //   MONTHS.forEach(month => {
// // //     const netRev = calculateNetRevenue(data, practice, region, month);
// // //     results['Net Revenue'][month] = netRev;
    
// // //     const { cogsBillable, cogsBench } = calculateCOGS(data, practice, region, month);
// // //     results['COGS Billable'][month] = cogsBillable;
// // //     results['COGS Bench'][month] = cogsBench;
// // //     const totalCogs = cogsBillable + cogsBench;
// // //     results['Total COGS'][month] = totalCogs;
    
// // //     if (netRev !== 0) {
// // //       results['COGS Billable %'][month] = (cogsBillable / netRev) * 100;
// // //       results['COGS Bench %'][month] = (cogsBench / netRev) * 100;
// // //       results['Total COGS %'][month] = (totalCogs / netRev) * 100;
// // //     } else {
// // //       results['COGS Billable %'][month] = 0;
// // //       results['COGS Bench %'][month] = 0;
// // //       results['Total COGS %'][month] = 0;
// // //     }
    
// // //     const grossProfit = netRev - totalCogs;
// // //     results['Gross Profit'][month] = grossProfit;
// // //     results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
// // //     const deliveryOverhead = calculateDeliveryOverhead(data, practice, region, month);
// // //     results['Delivery Overhead'][month] = deliveryOverhead;
// // //     results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
// // //     const deliveryMargin = grossProfit - deliveryOverhead;
// // //     results['Delivery Margin'][month] = deliveryMargin;
// // //     results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
// // //   });
  
// // //   // Calculate YTD
// // //   const sumValues = (obj) => Object.values(obj).reduce((a, b) => a + b, 0);
  
// // //   const ytdNetRev = sumValues(results['Net Revenue']);
// // //   const ytdCogsBillable = sumValues(results['COGS Billable']);
// // //   const ytdCogsBench = sumValues(results['COGS Bench']);
// // //   const ytdTotalCogs = sumValues(results['Total COGS']);
// // //   const ytdGrossProfit = sumValues(results['Gross Profit']);
// // //   const ytdDeliveryOverhead = sumValues(results['Delivery Overhead']);
// // //   const ytdDeliveryMargin = sumValues(results['Delivery Margin']);
  
// // //   results['Net Revenue']['YTD'] = ytdNetRev;
// // //   results['COGS Billable']['YTD'] = ytdCogsBillable;
// // //   results['COGS Bench']['YTD'] = ytdCogsBench;
// // //   results['Total COGS']['YTD'] = ytdTotalCogs;
// // //   results['Gross Profit']['YTD'] = ytdGrossProfit;
// // //   results['Delivery Overhead']['YTD'] = ytdDeliveryOverhead;
// // //   results['Delivery Margin']['YTD'] = ytdDeliveryMargin;
  
// // //   if (ytdNetRev !== 0) {
// // //     results['COGS Billable %']['YTD'] = (ytdCogsBillable / ytdNetRev) * 100;
// // //     results['COGS Bench %']['YTD'] = (ytdCogsBench / ytdNetRev) * 100;
// // //     results['Total COGS %']['YTD'] = (ytdTotalCogs / ytdNetRev) * 100;
// // //     results['Gross Profit %']['YTD'] = (ytdGrossProfit / ytdNetRev) * 100;
// // //     results['Delivery Overhead %']['YTD'] = (ytdDeliveryOverhead / ytdNetRev) * 100;
// // //     results['Delivery Margin %']['YTD'] = (ytdDeliveryMargin / ytdNetRev) * 100;
// // //   } else {
// // //     results['COGS Billable %']['YTD'] = 0;
// // //     results['COGS Bench %']['YTD'] = 0;
// // //     results['Total COGS %']['YTD'] = 0;
// // //     results['Gross Profit %']['YTD'] = 0;
// // //     results['Delivery Overhead %']['YTD'] = 0;
// // //     results['Delivery Margin %']['YTD'] = 0;
// // //   }
  
// // //   console.log('=== END CALCULATION ===');
  
// // //   return results;
// // // };

// // // /**
// // //  * Calculate TOTAL across ALL data (no filtering by practice/region) - Summary View
// // //  */
// // // export const calculateTotalAllData = (data) => {
// // //   console.log('=== CALCULATING TOTAL FOR ALL DATA ===');
// // //   console.log('Total rows:', data.length);
  
// // //   const results = {
// // //     'Net Revenue': {},
// // //     'Gross Profit': {},
// // //     'Gross Profit %': {},
// // //     'Delivery Margin': {},
// // //     'Delivery Margin %': {}
// // //   };
  
// // //   MONTHS.forEach(month => {
// // //     const filtered = filterDataByMonth(data, month);
    
// // //     // Net Revenue
// // //     const netRev = filtered.reduce((sum, row) => {
// // //       const value = parseFloat(row[columnMappings.netRev]) || 0;
// // //       return sum + value;
// // //     }, 0) / 1000;
// // //     results['Net Revenue'][month] = netRev;
    
// // //     // Total COGS
// // //     const totalCogs = filtered.reduce((sum, row) => {
// // //       const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
// // //       return sum + value;
// // //     }, 0) / 1000;
    
// // //     // Gross Profit
// // //     const grossProfit = netRev - totalCogs;
// // //     results['Gross Profit'][month] = grossProfit;
// // //     results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
// // //     // Delivery Overhead
// // //     const deliveryOverhead = filtered.reduce((sum, row) => {
// // //       const value = parseFloat(row[columnMappings.poh]) || 0;
// // //       return sum + value;
// // //     }, 0) / 1000;
    
// // //     // Delivery Margin
// // //     const deliveryMargin = grossProfit - deliveryOverhead;
// // //     results['Delivery Margin'][month] = deliveryMargin;
// // //     results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
// // //   });
  
// // //   // Calculate YTD
// // //   const sumValues = (obj) => Object.values(obj).reduce((a, b) => a + b, 0);
  
// // //   const ytdNetRev = sumValues(results['Net Revenue']);
// // //   const ytdGrossProfit = sumValues(results['Gross Profit']);
// // //   const ytdDeliveryMargin = sumValues(results['Delivery Margin']);
  
// // //   results['Net Revenue']['YTD'] = ytdNetRev;
// // //   results['Gross Profit']['YTD'] = ytdGrossProfit;
// // //   results['Gross Profit %']['YTD'] = ytdNetRev !== 0 ? (ytdGrossProfit / ytdNetRev) * 100 : 0;
// // //   results['Delivery Margin']['YTD'] = ytdDeliveryMargin;
// // //   results['Delivery Margin %']['YTD'] = ytdNetRev !== 0 ? (ytdDeliveryMargin / ytdNetRev) * 100 : 0;
  
// // //   console.log('Total Results (YTD Summary):');
// // //   console.log('  Net Revenue YTD:', ytdNetRev);
// // //   console.log('  Gross Profit YTD:', ytdGrossProfit);
// // //   console.log('  Delivery Margin YTD:', ytdDeliveryMargin);
// // //   console.log('=== END TOTAL CALCULATION ===');
  
// // //   return results;
// // // };

// // // /**
// // //  * Calculate summary metrics for specific practice/region combination - Summary View
// // //  */
// // // export const calculateSummaryMetrics = (data, practice, region) => {
// // //   const fullResults = calculateAllMonths(data, practice, region);
  
// // //   // Extract only the summary metrics
// // //   return {
// // //     'Net Revenue': fullResults['Net Revenue'],
// // //     'Gross Profit': fullResults['Gross Profit'],
// // //     'Gross Profit %': fullResults['Gross Profit %'],
// // //     'Delivery Margin': fullResults['Delivery Margin'],
// // //     'Delivery Margin %': fullResults['Delivery Margin %']
// // //   };
// // // };

// // // /**
// // //  * Format number: zero as -, else show as-is with proper formatting
// // //  */
// // // export const formatNumber = (value) => {
// // //   if (value === null || value === undefined || isNaN(value)) {
// // //     return '-';
// // //   }
  
// // //   const numValue = Number(value);
  
// // //   if (Math.abs(numValue) < 0.001) {
// // //     return '-';
// // //   }
  
// // //   return numValue.toLocaleString('en-US', { 
// // //     minimumFractionDigits: 2, 
// // //     maximumFractionDigits: 2 
// // //   });
// // // };

// // // /**
// // //  * Format percentage: zero as -, else show as-is with % sign
// // //  */
// // // export const formatPercent = (value) => {
// // //   if (value === null || value === undefined || isNaN(value)) {
// // //     return '-';
// // //   }
  
// // //   const numValue = Number(value);
  
// // //   if (Math.abs(numValue) < 0.01) {
// // //     return '-';
// // //   }
  
// // //   return `${numValue.toFixed(1)}%`;
// // // };

// // // /**
// // //  * Get all Practice-Region combinations
// // //  */
// // // export const getAllCombinations = (practices, regions) => {
// // //   const combinations = [];
// // //   practices.forEach(practice => {
// // //     regions.forEach(region => {
// // //       combinations.push({ practice, region });
// // //     });
// // //   });
// // //   return combinations;
// // // };

// // // export const calculateSelectiveTotalCumulative = (data, selectedPractice, selectedRegion) => {
// // //   console.log('=== CALCULATING CUMULATIVE SELECTIVE TOTAL ===');
// // //   console.log('Selected Practice:', selectedPractice || '(All)');
// // //   console.log('Selected Region:', selectedRegion || '(All)');
  
// // //   // Filter data based on selection
// // //   const filteredData = data.filter(row => {
// // //     const rowPractice = String(row[columnMappings.practice] || '').trim();
// // //     const rowRegion = String(row[columnMappings.region] || '').trim();
    
// // //     // Skip invalid rows
// // //     if (!rowPractice || !rowRegion || 
// // //         rowPractice.toLowerCase() === 'nan' || 
// // //         rowRegion.toLowerCase() === 'nan') {
// // //       return false;
// // //     }
    
// // //     // Apply filters
// // //     if (selectedPractice && selectedRegion) {
// // //       return rowPractice === selectedPractice && rowRegion === selectedRegion;
// // //     } else if (selectedPractice && !selectedRegion) {
// // //       return rowPractice === selectedPractice;
// // //     } else if (!selectedPractice && selectedRegion) {
// // //       return rowRegion === selectedRegion;
// // //     }
    
// // //     return false;
// // //   });
  
// // //   console.log('Filtered rows count:', filteredData.length);
  
// // //   // Get unique combinations for logging
// // //   const uniqueCombos = new Set();
// // //   filteredData.forEach(row => {
// // //     const p = String(row[columnMappings.practice] || '').trim();
// // //     const r = String(row[columnMappings.region] || '').trim();
// // //     uniqueCombos.add(`${p} | ${r}`);
// // //   });
// // //   console.log('Unique Practice-Region combinations included:');
// // //   Array.from(uniqueCombos).forEach(combo => console.log(`  - ${combo}`));
  
// // //   const results = {
// // //     'Net Revenue': {},
// // //     'Gross Profit': {},
// // //     'Gross Profit %': {},
// // //     'Delivery Margin': {},
// // //     'Delivery Margin %': {}
// // //   };
  
// // //   const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
// // //   MONTHS.forEach(month => {
// // //     // Filter by month
// // //     const monthData = filteredData.filter(row => {
// // //       const rowMonth = String(row[columnMappings.month] || '').trim();
// // //       return rowMonth === month;
// // //     });
    
// // //     // Net Revenue
// // //     const netRev = monthData.reduce((sum, row) => {
// // //       const value = parseFloat(row[columnMappings.netRev]) || 0;
// // //       return sum + value;
// // //     }, 0) / 1000;
// // //     results['Net Revenue'][month] = netRev;
    
// // //     // Total COGS
// // //     const totalCogs = monthData.reduce((sum, row) => {
// // //       const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
// // //       return sum + value;
// // //     }, 0) / 1000;
    
// // //     // Gross Profit
// // //     const grossProfit = netRev - totalCogs;
// // //     results['Gross Profit'][month] = grossProfit;
// // //     results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
// // //     // Delivery Overhead
// // //     const deliveryOverhead = monthData.reduce((sum, row) => {
// // //       const value = parseFloat(row[columnMappings.poh]) || 0;
// // //       return sum + value;
// // //     }, 0) / 1000;
    
// // //     // Delivery Margin
// // //     const deliveryMargin = grossProfit - deliveryOverhead;
// // //     results['Delivery Margin'][month] = deliveryMargin;
// // //     results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
// // //   });
  
// // //   // Calculate YTD
// // //   const sumValues = (obj) => Object.values(obj).reduce((a, b) => a + b, 0);
  
// // //   const ytdNetRev = sumValues(results['Net Revenue']);
// // //   const ytdGrossProfit = sumValues(results['Gross Profit']);
// // //   const ytdDeliveryMargin = sumValues(results['Delivery Margin']);
  
// // //   results['Net Revenue']['YTD'] = ytdNetRev;
// // //   results['Gross Profit']['YTD'] = ytdGrossProfit;
// // //   results['Gross Profit %']['YTD'] = ytdNetRev !== 0 ? (ytdGrossProfit / ytdNetRev) * 100 : 0;
// // //   results['Delivery Margin']['YTD'] = ytdDeliveryMargin;
// // //   results['Delivery Margin %']['YTD'] = ytdNetRev !== 0 ? (ytdDeliveryMargin / ytdNetRev) * 100 : 0;
  
// // //   console.log('Cumulative Results (YTD Summary):');
// // //   console.log('  Net Revenue YTD:', ytdNetRev);
// // //   console.log('  Gross Profit YTD:', ytdGrossProfit);
// // //   console.log('  Delivery Margin YTD:', ytdDeliveryMargin);
// // //   console.log('=== END CUMULATIVE CALCULATION ===');
  
// // //   // Return info about what was included
// // //   return {
// // //     results,
// // //     includedCombinations: Array.from(uniqueCombos),
// // //     totalRows: filteredData.length
// // //   };
// // // };
// // import * as XLSX from 'xlsx';

// // const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// // let columnMappings = {
// //   practice: 'Practice',
// //   region: 'Region',
// //   month: 'Month',
// //   netRev: 'Net REV',
// //   cogsWithoutOverhead: 'COGS w/o Overhead',
// //   billableBench: 'Billable / Bench',
// //   poh: 'POH'
// // };

// // export const parseExcelData = (workbook) => {
// //   const firstSheetName = workbook.SheetNames[0];
// //   const worksheet = workbook.Sheets[firstSheetName];
  
// //   const rawData = XLSX.utils.sheet_to_json(worksheet, { 
// //     header: 1,
// //     defval: '',
// //     raw: true
// //   });
  
// //   console.log('=== DEBUG: Excel File Analysis ===');
// //   console.log('Sheet name:', firstSheetName);
// //   console.log('Total rows:', rawData.length);
  
// //   if (rawData.length < 3) {
// //     throw new Error('Excel file does not contain enough data rows');
// //   }
  
// //   let headerRowIndex = -1;
// //   for (let i = 0; i < Math.min(10, rawData.length); i++) {
// //     const row = rawData[i];
// //     if (row && Array.isArray(row)) {
// //       const rowStrings = row.map(cell => String(cell || '').trim().toLowerCase());
// //       if (rowStrings.includes('practice') || rowStrings.includes('region')) {
// //         headerRowIndex = i;
// //         console.log(`Found header row at index ${i}`);
// //         break;
// //       }
// //     }
// //   }
  
// //   if (headerRowIndex === -1) {
// //     headerRowIndex = 1;
// //     console.log(`Using default header row index 1`);
// //   }
  
// //   const headers = rawData[headerRowIndex].map(h => String(h || '').trim());
// //   console.log('Headers found:', headers);
  
// //   headers.forEach(header => {
// //     const headerLower = header.toLowerCase();
// //     if (headerLower === 'practice') columnMappings.practice = header;
// //     if (headerLower === 'region') columnMappings.region = header;
// //     if (headerLower === 'month') columnMappings.month = header;
// //     if (headerLower === 'net rev' || headerLower === 'net_rev') columnMappings.netRev = header;
// //     if (headerLower.includes('cogs') && headerLower.includes('overhead')) columnMappings.cogsWithoutOverhead = header;
// //     if (headerLower.includes('billable')) columnMappings.billableBench = header;
// //     if (headerLower === 'poh') columnMappings.poh = header;
// //   });
  
// //   console.log('Column mappings:', columnMappings);
  
// //   const dataRows = rawData.slice(headerRowIndex + 1);
  
// //   const data = dataRows
// //     .filter(row => row && row.some(cell => cell !== '' && cell !== null && cell !== undefined))
// //     .map(row => {
// //       const obj = {};
// //       headers.forEach((header, index) => {
// //         if (header) {
// //           obj[header] = row[index] !== undefined ? row[index] : '';
// //         }
// //       });
// //       return obj;
// //     });
  
// //   console.log(`Parsed data objects: ${data.length}`);
  
// //   if (data.length > 0) {
// //     console.log('Sample data (first 3 rows):');
// //     data.slice(0, 3).forEach((row, i) => {
// //       console.log(`Row ${i}:`, {
// //         Practice: row[columnMappings.practice],
// //         Region: row[columnMappings.region],
// //         Month: row[columnMappings.month],
// //         'Net REV': row[columnMappings.netRev],
// //         'COGS w/o Overhead': row[columnMappings.cogsWithoutOverhead],
// //         'Billable / Bench': row[columnMappings.billableBench],
// //         'POH': row[columnMappings.poh]
// //       });
// //     });
// //   }
  
// //   const uniqueMonths = [...new Set(data.map(row => row[columnMappings.month]))];
// //   console.log('Unique Month values:', uniqueMonths);
// //   console.log('=== END DEBUG ===');
  
// //   return data;
// // };

// // export const getUniqueValues = (data) => {
// //   if (!data || data.length === 0) {
// //     return { practices: [], regions: [] };
// //   }
  
// //   const practiceSet = new Set();
// //   const regionSet = new Set();
  
// //   data.forEach(row => {
// //     const practice = String(row[columnMappings.practice] || '').trim();
// //     const region = String(row[columnMappings.region] || '').trim();
    
// //     if (practice && practice.toLowerCase() !== 'nan' && practice !== '') {
// //       practiceSet.add(practice);
// //     }
// //     if (region && region.toLowerCase() !== 'nan' && region !== '') {
// //       regionSet.add(region);
// //     }
// //   });
  
// //   return { 
// //     practices: Array.from(practiceSet).sort(),
// //     regions: Array.from(regionSet).sort()
// //   };
// // };

// // export const getFilteredCombinations = (data, selectedPractice, selectedRegion) => {
// //   if (!data || data.length === 0) {
// //     return [];
// //   }
  
// //   const combinationsSet = new Set();
  
// //   data.forEach(row => {
// //     const practice = String(row[columnMappings.practice] || '').trim();
// //     const region = String(row[columnMappings.region] || '').trim();
    
// //     if (!practice || !region || practice.toLowerCase() === 'nan' || region.toLowerCase() === 'nan') {
// //       return;
// //     }
    
// //     let matches = false;
    
// //     if (selectedPractice && selectedRegion) {
// //       matches = practice === selectedPractice && region === selectedRegion;
// //     } else if (selectedPractice && !selectedRegion) {
// //       matches = practice === selectedPractice;
// //     } else if (!selectedPractice && selectedRegion) {
// //       matches = region === selectedRegion;
// //     }
    
// //     if (matches) {
// //       combinationsSet.add(JSON.stringify({ practice, region }));
// //     }
// //   });
  
// //   const combinations = Array.from(combinationsSet).map(str => JSON.parse(str));
  
// //   combinations.sort((a, b) => {
// //     if (a.practice !== b.practice) {
// //       return a.practice.localeCompare(b.practice);
// //     }
// //     return a.region.localeCompare(b.region);
// //   });
  
// //   return combinations;
// // };

// // const filterData = (data, practice, region, month) => {
// //   return data.filter(row => {
// //     const rowPractice = String(row[columnMappings.practice] || '').trim();
// //     const rowRegion = String(row[columnMappings.region] || '').trim();
// //     const rowMonth = String(row[columnMappings.month] || '').trim();
    
// //     return rowPractice === practice && rowRegion === region && rowMonth === month;
// //   });
// // };

// // const filterDataByMonth = (data, month) => {
// //   return data.filter(row => {
// //     const rowMonth = String(row[columnMappings.month] || '').trim();
// //     return rowMonth === month;
// //   });
// // };

// // export const calculateNetRevenue = (data, practice, region, month) => {
// //   const filtered = filterData(data, practice, region, month);
  
// //   return filtered.reduce((sum, row) => {
// //     const value = parseFloat(row[columnMappings.netRev]) || 0;
// //     return sum + value;
// //   }, 0) / 1000;
// // };

// // export const calculateCOGS = (data, practice, region, month) => {
// //   const filtered = filterData(data, practice, region, month);
  
// //   const billableRows = filtered.filter(row => {
// //     const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
// //     return val === 'billable';
// //   });
// //   const cogsBillable = billableRows.reduce((sum, row) => {
// //     const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
// //     return sum + value;
// //   }, 0) / 1000;
  
// //   const benchRows = filtered.filter(row => {
// //     const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
// //     return val === 'bench';
// //   });
// //   const cogsBench = benchRows.reduce((sum, row) => {
// //     const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
// //     return sum + value;
// //   }, 0) / 1000;
  
// //   return { cogsBillable, cogsBench };
// // };

// // export const calculateDeliveryOverhead = (data, practice, region, month) => {
// //   const filtered = filterData(data, practice, region, month);
  
// //   return filtered.reduce((sum, row) => {
// //     const value = parseFloat(row[columnMappings.poh]) || 0;
// //     return sum + value;
// //   }, 0) / 1000;
// // };

// // export const calculateAllMonths = (data, practice, region) => {
// //   const results = {
// //     'Net Revenue': {},
// //     'COGS Billable': {},
// //     'COGS Bench': {},
// //     'Total COGS': {},
// //     'COGS Billable %': {},
// //     'COGS Bench %': {},
// //     'Total COGS %': {},
// //     'Gross Profit': {},
// //     'Gross Profit %': {},
// //     'Delivery Overhead': {},
// //     'Delivery Overhead %': {},
// //     'Delivery Margin': {},
// //     'Delivery Margin %': {}
// //   };
  
// //   MONTHS.forEach(month => {
// //     const netRev = calculateNetRevenue(data, practice, region, month);
// //     results['Net Revenue'][month] = netRev;
    
// //     const { cogsBillable, cogsBench } = calculateCOGS(data, practice, region, month);
// //     results['COGS Billable'][month] = cogsBillable;
// //     results['COGS Bench'][month] = cogsBench;
// //     const totalCogs = cogsBillable + cogsBench;
// //     results['Total COGS'][month] = totalCogs;
    
// //     if (netRev !== 0) {
// //       results['COGS Billable %'][month] = (cogsBillable / netRev) * 100;
// //       results['COGS Bench %'][month] = (cogsBench / netRev) * 100;
// //       results['Total COGS %'][month] = (totalCogs / netRev) * 100;
// //     } else {
// //       results['COGS Billable %'][month] = 0;
// //       results['COGS Bench %'][month] = 0;
// //       results['Total COGS %'][month] = 0;
// //     }
    
// //     const grossProfit = netRev - totalCogs;
// //     results['Gross Profit'][month] = grossProfit;
// //     results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
// //     const deliveryOverhead = calculateDeliveryOverhead(data, practice, region, month);
// //     results['Delivery Overhead'][month] = deliveryOverhead;
// //     results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
// //     const deliveryMargin = grossProfit - deliveryOverhead;
// //     results['Delivery Margin'][month] = deliveryMargin;
// //     results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
// //   });
  
// //   const sumMonths = (obj) => MONTHS.reduce((sum, month) => sum + (obj[month] || 0), 0);
  
// //   const ytdNetRev = sumMonths(results['Net Revenue']);
// //   const ytdCogsBillable = sumMonths(results['COGS Billable']);
// //   const ytdCogsBench = sumMonths(results['COGS Bench']);
// //   const ytdTotalCogs = sumMonths(results['Total COGS']);
// //   const ytdGrossProfit = sumMonths(results['Gross Profit']);
// //   const ytdDeliveryOverhead = sumMonths(results['Delivery Overhead']);
// //   const ytdDeliveryMargin = sumMonths(results['Delivery Margin']);
  
// //   results['Net Revenue']['YTD'] = ytdNetRev;
// //   results['COGS Billable']['YTD'] = ytdCogsBillable;
// //   results['COGS Bench']['YTD'] = ytdCogsBench;
// //   results['Total COGS']['YTD'] = ytdTotalCogs;
// //   results['Gross Profit']['YTD'] = ytdGrossProfit;
// //   results['Delivery Overhead']['YTD'] = ytdDeliveryOverhead;
// //   results['Delivery Margin']['YTD'] = ytdDeliveryMargin;
  
// //   if (ytdNetRev !== 0) {
// //     results['COGS Billable %']['YTD'] = (ytdCogsBillable / ytdNetRev) * 100;
// //     results['COGS Bench %']['YTD'] = (ytdCogsBench / ytdNetRev) * 100;
// //     results['Total COGS %']['YTD'] = (ytdTotalCogs / ytdNetRev) * 100;
// //     results['Gross Profit %']['YTD'] = (ytdGrossProfit / ytdNetRev) * 100;
// //     results['Delivery Overhead %']['YTD'] = (ytdDeliveryOverhead / ytdNetRev) * 100;
// //     results['Delivery Margin %']['YTD'] = (ytdDeliveryMargin / ytdNetRev) * 100;
// //   } else {
// //     results['COGS Billable %']['YTD'] = 0;
// //     results['COGS Bench %']['YTD'] = 0;
// //     results['Total COGS %']['YTD'] = 0;
// //     results['Gross Profit %']['YTD'] = 0;
// //     results['Delivery Overhead %']['YTD'] = 0;
// //     results['Delivery Margin %']['YTD'] = 0;
// //   }
  
// //   return results;
// // };

// // /**
// //  * UPDATED: Calculate TOTAL across ALL data - NOW ALL 13 METRICS
// //  */
// // export const calculateTotalAllData = (data) => {
// //   console.log('=== CALCULATING TOTAL FOR ALL DATA (ALL 13 METRICS) ===');
// //   console.log('Total rows:', data.length);
  
// //   const results = {
// //     'Net Revenue': {},
// //     'COGS Billable': {},
// //     'COGS Bench': {},
// //     'Total COGS': {},
// //     'COGS Billable %': {},
// //     'COGS Bench %': {},
// //     'Total COGS %': {},
// //     'Gross Profit': {},
// //     'Gross Profit %': {},
// //     'Delivery Overhead': {},
// //     'Delivery Overhead %': {},
// //     'Delivery Margin': {},
// //     'Delivery Margin %': {}
// //   };
  
// //   MONTHS.forEach(month => {
// //     const filtered = filterDataByMonth(data, month);
    
// //     // Net Revenue
// //     const netRev = filtered.reduce((sum, row) => {
// //       const value = parseFloat(row[columnMappings.netRev]) || 0;
// //       return sum + value;
// //     }, 0) / 1000;
// //     results['Net Revenue'][month] = netRev;
    
// //     // COGS Billable
// //     const billableRows = filtered.filter(row => {
// //       const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
// //       return val === 'billable';
// //     });
// //     const cogsBillable = billableRows.reduce((sum, row) => {
// //       const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
// //       return sum + value;
// //     }, 0) / 1000;
// //     results['COGS Billable'][month] = cogsBillable;
    
// //     // COGS Bench
// //     const benchRows = filtered.filter(row => {
// //       const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
// //       return val === 'bench';
// //     });
// //     const cogsBench = benchRows.reduce((sum, row) => {
// //       const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
// //       return sum + value;
// //     }, 0) / 1000;
// //     results['COGS Bench'][month] = cogsBench;
    
// //     // Total COGS
// //     const totalCogs = cogsBillable + cogsBench;
// //     results['Total COGS'][month] = totalCogs;
    
// //     // COGS Percentages
// //     if (netRev !== 0) {
// //       results['COGS Billable %'][month] = (cogsBillable / netRev) * 100;
// //       results['COGS Bench %'][month] = (cogsBench / netRev) * 100;
// //       results['Total COGS %'][month] = (totalCogs / netRev) * 100;
// //     } else {
// //       results['COGS Billable %'][month] = 0;
// //       results['COGS Bench %'][month] = 0;
// //       results['Total COGS %'][month] = 0;
// //     }
    
// //     // Gross Profit
// //     const grossProfit = netRev - totalCogs;
// //     results['Gross Profit'][month] = grossProfit;
// //     results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
// //     // Delivery Overhead
// //     const deliveryOverhead = filtered.reduce((sum, row) => {
// //       const value = parseFloat(row[columnMappings.poh]) || 0;
// //       return sum + value;
// //     }, 0) / 1000;
// //     results['Delivery Overhead'][month] = deliveryOverhead;
// //     results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
// //     // Delivery Margin
// //     const deliveryMargin = grossProfit - deliveryOverhead;
// //     results['Delivery Margin'][month] = deliveryMargin;
// //     results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
// //   });
  
// //   // YTD for ALL metrics
// //   const sumMonths = (obj) => MONTHS.reduce((sum, month) => sum + (obj[month] || 0), 0);
  
// //   const ytdNetRev = sumMonths(results['Net Revenue']);
// //   const ytdCogsBillable = sumMonths(results['COGS Billable']);
// //   const ytdCogsBench = sumMonths(results['COGS Bench']);
// //   const ytdTotalCogs = sumMonths(results['Total COGS']);
// //   const ytdGrossProfit = sumMonths(results['Gross Profit']);
// //   const ytdDeliveryOverhead = sumMonths(results['Delivery Overhead']);
// //   const ytdDeliveryMargin = sumMonths(results['Delivery Margin']);
  
// //   results['Net Revenue']['YTD'] = ytdNetRev;
// //   results['COGS Billable']['YTD'] = ytdCogsBillable;
// //   results['COGS Bench']['YTD'] = ytdCogsBench;
// //   results['Total COGS']['YTD'] = ytdTotalCogs;
// //   results['Gross Profit']['YTD'] = ytdGrossProfit;
// //   results['Delivery Overhead']['YTD'] = ytdDeliveryOverhead;
// //   results['Delivery Margin']['YTD'] = ytdDeliveryMargin;
  
// //   if (ytdNetRev !== 0) {
// //     results['COGS Billable %']['YTD'] = (ytdCogsBillable / ytdNetRev) * 100;
// //     results['COGS Bench %']['YTD'] = (ytdCogsBench / ytdNetRev) * 100;
// //     results['Total COGS %']['YTD'] = (ytdTotalCogs / ytdNetRev) * 100;
// //     results['Gross Profit %']['YTD'] = (ytdGrossProfit / ytdNetRev) * 100;
// //     results['Delivery Overhead %']['YTD'] = (ytdDeliveryOverhead / ytdNetRev) * 100;
// //     results['Delivery Margin %']['YTD'] = (ytdDeliveryMargin / ytdNetRev) * 100;
// //   } else {
// //     results['COGS Billable %']['YTD'] = 0;
// //     results['COGS Bench %']['YTD'] = 0;
// //     results['Total COGS %']['YTD'] = 0;
// //     results['Gross Profit %']['YTD'] = 0;
// //     results['Delivery Overhead %']['YTD'] = 0;
// //     results['Delivery Margin %']['YTD'] = 0;
// //   }
  
// //   console.log('=== END TOTAL CALCULATION ===');
  
// //   return results;
// // };

// // /**
// //  * UPDATED: Selective Total - ALL 13 METRICS cumulative
// //  */
// // export const calculateSelectiveTotalCumulative = (data, selectedPractice, selectedRegion) => {
// //   console.log('=== CALCULATING CUMULATIVE SELECTIVE TOTAL (ALL METRICS) ===');
  
// //   const filteredData = data.filter(row => {
// //     const rowPractice = String(row[columnMappings.practice] || '').trim();
// //     const rowRegion = String(row[columnMappings.region] || '').trim();
    
// //     if (!rowPractice || !rowRegion || 
// //         rowPractice.toLowerCase() === 'nan' || 
// //         rowRegion.toLowerCase() === 'nan') {
// //       return false;
// //     }
    
// //     if (selectedPractice && selectedRegion) {
// //       return rowPractice === selectedPractice && rowRegion === selectedRegion;
// //     } else if (selectedPractice && !selectedRegion) {
// //       return rowPractice === selectedPractice;
// //     } else if (!selectedPractice && selectedRegion) {
// //       return rowRegion === selectedRegion;
// //     }
    
// //     return false;
// //   });
  
// //   console.log('Filtered rows count:', filteredData.length);
  
// //   const uniqueCombos = new Set();
// //   filteredData.forEach(row => {
// //     const p = String(row[columnMappings.practice] || '').trim();
// //     const r = String(row[columnMappings.region] || '').trim();
// //     uniqueCombos.add(`${p} | ${r}`);
// //   });
  
// //   const results = {
// //     'Net Revenue': {},
// //     'COGS Billable': {},
// //     'COGS Bench': {},
// //     'Total COGS': {},
// //     'COGS Billable %': {},
// //     'COGS Bench %': {},
// //     'Total COGS %': {},
// //     'Gross Profit': {},
// //     'Gross Profit %': {},
// //     'Delivery Overhead': {},
// //     'Delivery Overhead %': {},
// //     'Delivery Margin': {},
// //     'Delivery Margin %': {}
// //   };
  
// //   MONTHS.forEach(month => {
// //     const monthData = filteredData.filter(row => {
// //       const rowMonth = String(row[columnMappings.month] || '').trim();
// //       return rowMonth === month;
// //     });
    
// //     // Net Revenue
// //     const netRev = monthData.reduce((sum, row) => {
// //       const value = parseFloat(row[columnMappings.netRev]) || 0;
// //       return sum + value;
// //     }, 0) / 1000;
// //     results['Net Revenue'][month] = netRev;
    
// //     // COGS Billable
// //     const billableRows = monthData.filter(row => {
// //       const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
// //       return val === 'billable';
// //     });
// //     const cogsBillable = billableRows.reduce((sum, row) => {
// //       const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
// //       return sum + value;
// //     }, 0) / 1000;
// //     results['COGS Billable'][month] = cogsBillable;
    
// //     // COGS Bench
// //     const benchRows = monthData.filter(row => {
// //       const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
// //       return val === 'bench';
// //     });
// //     const cogsBench = benchRows.reduce((sum, row) => {
// //       const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
// //       return sum + value;
// //     }, 0) / 1000;
// //     results['COGS Bench'][month] = cogsBench;
    
// //     // Total COGS
// //     const totalCogs = cogsBillable + cogsBench;
// //     results['Total COGS'][month] = totalCogs;
    
// //     // COGS Percentages
// //     if (netRev !== 0) {
// //       results['COGS Billable %'][month] = (cogsBillable / netRev) * 100;
// //       results['COGS Bench %'][month] = (cogsBench / netRev) * 100;
// //       results['Total COGS %'][month] = (totalCogs / netRev) * 100;
// //     } else {
// //       results['COGS Billable %'][month] = 0;
// //       results['COGS Bench %'][month] = 0;
// //       results['Total COGS %'][month] = 0;
// //     }
    
// //     // Gross Profit
// //     const grossProfit = netRev - totalCogs;
// //     results['Gross Profit'][month] = grossProfit;
// //     results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
// //     // Delivery Overhead
// //     const deliveryOverhead = monthData.reduce((sum, row) => {
// //       const value = parseFloat(row[columnMappings.poh]) || 0;
// //       return sum + value;
// //     }, 0) / 1000;
// //     results['Delivery Overhead'][month] = deliveryOverhead;
// //     results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
// //     // Delivery Margin
// //     const deliveryMargin = grossProfit - deliveryOverhead;
// //     results['Delivery Margin'][month] = deliveryMargin;
// //     results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
// //   });
  
// //   // YTD
// //   const sumMonths = (obj) => MONTHS.reduce((sum, month) => sum + (obj[month] || 0), 0);
  
// //   const ytdNetRev = sumMonths(results['Net Revenue']);
// //   const ytdCogsBillable = sumMonths(results['COGS Billable']);
// //   const ytdCogsBench = sumMonths(results['COGS Bench']);
// //   const ytdTotalCogs = sumMonths(results['Total COGS']);
// //   const ytdGrossProfit = sumMonths(results['Gross Profit']);
// //   const ytdDeliveryOverhead = sumMonths(results['Delivery Overhead']);
// //   const ytdDeliveryMargin = sumMonths(results['Delivery Margin']);
  
// //   results['Net Revenue']['YTD'] = ytdNetRev;
// //   results['COGS Billable']['YTD'] = ytdCogsBillable;
// //   results['COGS Bench']['YTD'] = ytdCogsBench;
// //   results['Total COGS']['YTD'] = ytdTotalCogs;
// //   results['Gross Profit']['YTD'] = ytdGrossProfit;
// //   results['Delivery Overhead']['YTD'] = ytdDeliveryOverhead;
// //   results['Delivery Margin']['YTD'] = ytdDeliveryMargin;
  
// //   if (ytdNetRev !== 0) {
// //     results['COGS Billable %']['YTD'] = (ytdCogsBillable / ytdNetRev) * 100;
// //     results['COGS Bench %']['YTD'] = (ytdCogsBench / ytdNetRev) * 100;
// //     results['Total COGS %']['YTD'] = (ytdTotalCogs / ytdNetRev) * 100;
// //     results['Gross Profit %']['YTD'] = (ytdGrossProfit / ytdNetRev) * 100;
// //     results['Delivery Overhead %']['YTD'] = (ytdDeliveryOverhead / ytdNetRev) * 100;
// //     results['Delivery Margin %']['YTD'] = (ytdDeliveryMargin / ytdNetRev) * 100;
// //   } else {
// //     results['COGS Billable %']['YTD'] = 0;
// //     results['COGS Bench %']['YTD'] = 0;
// //     results['Total COGS %']['YTD'] = 0;
// //     results['Gross Profit %']['YTD'] = 0;
// //     results['Delivery Overhead %']['YTD'] = 0;
// //     results['Delivery Margin %']['YTD'] = 0;
// //   }
  
// //   console.log('=== END CUMULATIVE CALCULATION ===');
  
// //   return {
// //     results,
// //     includedCombinations: Array.from(uniqueCombos),
// //     totalRows: filteredData.length
// //   };
// // };

// // export const formatNumber = (value) => {
// //   if (value === null || value === undefined || isNaN(value)) {
// //     return '-';
// //   }
  
// //   const numValue = Number(value);
  
// //   if (Math.abs(numValue) < 0.001) {
// //     return '-';
// //   }
  
// //   if (numValue < 0) {
// //     return `(${Math.abs(numValue).toLocaleString('en-US', { 
// //       minimumFractionDigits: 2, 
// //       maximumFractionDigits: 2 
// //     })})`;
// //   }
  
// //   return numValue.toLocaleString('en-US', { 
// //     minimumFractionDigits: 2, 
// //     maximumFractionDigits: 2 
// //   });
// // };

// // export const formatPercent = (value) => {
// //   if (value === null || value === undefined || isNaN(value)) {
// //     return '-';
// //   }
  
// //   const numValue = Number(value);
  
// //   if (Math.abs(numValue) < 0.01) {
// //     return '-';
// //   }
  
// //   if (numValue < 0) {
// //     return `(${Math.abs(numValue).toFixed(1)}%)`;
// //   }
  
// //   return `${numValue.toFixed(1)}%`;
// // };

// // export const getAllCombinations = (practices, regions) => {
// //   const combinations = [];
// //   practices.forEach(practice => {
// //     regions.forEach(region => {
// //       combinations.push({ practice, region });
// //     });
// //   });
// //   return combinations;
// // };
// import * as XLSX from 'xlsx';

// const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// let columnMappings = {
//   practice: 'Practice',
//   region: 'Region',
//   month: 'Month',
//   netRev: 'Net REV',
//   cogsWithoutOverhead: 'COGS w/o Overhead',
//   billableBench: 'Billable / Bench',
//   poh: 'POH',
//   dm: null,           // ← Optional, null by default
//   doh: null           // ← Optional, null by default
// };

// // Track which optional columns are available
// let optionalColumns = {
//   hasDM: false,
//   hasDOH: false
// };

// // Export so components can check
// export const getOptionalColumns = () => ({ ...optionalColumns });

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
  
//   if (rawData.length < 3) {
//     throw new Error('Excel file does not contain enough data rows');
//   }
  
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
//     headerRowIndex = 1;
//     console.log(`Using default header row index 1`);
//   }
  
//   const headers = rawData[headerRowIndex].map(h => String(h || '').trim());
//   console.log('Headers found:', headers);
  
//   // Reset optional columns
//   optionalColumns.hasDM = false;
//   optionalColumns.hasDOH = false;
//   columnMappings.dm = null;
//   columnMappings.doh = null;
  
//   headers.forEach(header => {
//     const headerLower = header.toLowerCase();
//     if (headerLower === 'practice') columnMappings.practice = header;
//     if (headerLower === 'region') columnMappings.region = header;
//     if (headerLower === 'month') columnMappings.month = header;
//     if (headerLower === 'net rev' || headerLower === 'net_rev') columnMappings.netRev = header;
//     if (headerLower.includes('cogs') && headerLower.includes('overhead')) columnMappings.cogsWithoutOverhead = header;
//     if (headerLower.includes('billable')) columnMappings.billableBench = header;
//     if (headerLower === 'poh') columnMappings.poh = header;
    
//     // Optional columns - only set if found
//     if (headerLower === 'dm') {
//       columnMappings.dm = header;
//       optionalColumns.hasDM = true;
//       console.log('✅ Found optional column: DM');
//     }
//     if (headerLower === 'doh') {
//       columnMappings.doh = header;
//       optionalColumns.hasDOH = true;
//       console.log('✅ Found optional column: DOH');
//     }
//   });
  
//   console.log('Column mappings:', columnMappings);
//   console.log('Optional columns available:', optionalColumns);
  
//   const dataRows = rawData.slice(headerRowIndex + 1);
  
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
  
//   if (data.length > 0) {
//     console.log('Sample data (first 3 rows):');
//     data.slice(0, 3).forEach((row, i) => {
//       const sample = {
//         Practice: row[columnMappings.practice],
//         Region: row[columnMappings.region],
//         Month: row[columnMappings.month],
//         'Net REV': row[columnMappings.netRev],
//         'COGS w/o Overhead': row[columnMappings.cogsWithoutOverhead],
//         'Billable / Bench': row[columnMappings.billableBench],
//         'POH': row[columnMappings.poh]
//       };
//       if (optionalColumns.hasDM) sample['DM'] = row[columnMappings.dm];
//       if (optionalColumns.hasDOH) sample['DOH'] = row[columnMappings.doh];
//       console.log(`Row ${i}:`, sample);
//     });
//   }
  
//   const uniqueMonths = [...new Set(data.map(row => row[columnMappings.month]))];
//   console.log('Unique Month values:', uniqueMonths);
//   console.log('=== END DEBUG ===');
  
//   return data;
// };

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

// export const getFilteredCombinations = (data, selectedPractice, selectedRegion) => {
//   if (!data || data.length === 0) {
//     return [];
//   }
  
//   const combinationsSet = new Set();
  
//   data.forEach(row => {
//     const practice = String(row[columnMappings.practice] || '').trim();
//     const region = String(row[columnMappings.region] || '').trim();
    
//     if (!practice || !region || practice.toLowerCase() === 'nan' || region.toLowerCase() === 'nan') {
//       return;
//     }
    
//     let matches = false;
    
//     if (selectedPractice && selectedRegion) {
//       matches = practice === selectedPractice && region === selectedRegion;
//     } else if (selectedPractice && !selectedRegion) {
//       matches = practice === selectedPractice;
//     } else if (!selectedPractice && selectedRegion) {
//       matches = region === selectedRegion;
//     }
    
//     if (matches) {
//       combinationsSet.add(JSON.stringify({ practice, region }));
//     }
//   });
  
//   const combinations = Array.from(combinationsSet).map(str => JSON.parse(str));
  
//   combinations.sort((a, b) => {
//     if (a.practice !== b.practice) {
//       return a.practice.localeCompare(b.practice);
//     }
//     return a.region.localeCompare(b.region);
//   });
  
//   return combinations;
// };

// const filterData = (data, practice, region, month) => {
//   return data.filter(row => {
//     const rowPractice = String(row[columnMappings.practice] || '').trim();
//     const rowRegion = String(row[columnMappings.region] || '').trim();
//     const rowMonth = String(row[columnMappings.month] || '').trim();
//     return rowPractice === practice && rowRegion === region && rowMonth === month;
//   });
// };

// const filterDataByMonth = (data, month) => {
//   return data.filter(row => {
//     const rowMonth = String(row[columnMappings.month] || '').trim();
//     return rowMonth === month;
//   });
// };

// export const calculateNetRevenue = (data, practice, region, month) => {
//   const filtered = filterData(data, practice, region, month);
//   return filtered.reduce((sum, row) => {
//     const value = parseFloat(row[columnMappings.netRev]) || 0;
//     return sum + value;
//   }, 0) / 1000;
// };

// export const calculateCOGS = (data, practice, region, month) => {
//   const filtered = filterData(data, practice, region, month);
  
//   const billableRows = filtered.filter(row => {
//     const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
//     return val === 'billable';
//   });
//   const cogsBillable = billableRows.reduce((sum, row) => {
//     const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
//     return sum + value;
//   }, 0) / 1000;
  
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

// export const calculateDeliveryOverhead = (data, practice, region, month) => {
//   const filtered = filterData(data, practice, region, month);
//   return filtered.reduce((sum, row) => {
//     const value = parseFloat(row[columnMappings.poh]) || 0;
//     return sum + value;
//   }, 0) / 1000;
// };

// /**
//  * Calculate all metrics for all 12 months plus YTD
//  * DOH & DM only included if columns exist in Excel
//  */
// export const calculateAllMonths = (data, practice, region) => {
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
  
//   // Only add DOH/DM if columns exist
//   if (optionalColumns.hasDOH) {
//     results['DOH'] = {};
//     results['DOH %'] = {};
//   }
//   if (optionalColumns.hasDM) {
//     results['DM'] = {};
//     results['DM %'] = {};
//   }
  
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
    
//     // DOH - only if column exists
//     if (optionalColumns.hasDOH) {
//       const filtered = filterData(data, practice, region, month);
//       const doh = filtered.reduce((sum, row) => {
//         const value = parseFloat(row[columnMappings.doh]) || 0;
//         return sum + value;
//       }, 0) / 1000;
//       results['DOH'][month] = doh;
//       results['DOH %'][month] = netRev !== 0 ? (doh / netRev) * 100 : 0;
//     }
    
//     // DM - only if column exists
//     if (optionalColumns.hasDM) {
//       const filtered = filterData(data, practice, region, month);
//       const dm = filtered.reduce((sum, row) => {
//         const value = parseFloat(row[columnMappings.dm]) || 0;
//         return sum + value;
//       }, 0) / 1000;
//       results['DM'][month] = dm;
//       results['DM %'][month] = netRev !== 0 ? (dm / netRev) * 100 : 0;
//     }
//   });
  
//   // YTD
//   const sumMonths = (obj) => MONTHS.reduce((sum, month) => sum + (obj[month] || 0), 0);
  
//   const ytdNetRev = sumMonths(results['Net Revenue']);
//   const ytdCogsBillable = sumMonths(results['COGS Billable']);
//   const ytdCogsBench = sumMonths(results['COGS Bench']);
//   const ytdTotalCogs = sumMonths(results['Total COGS']);
//   const ytdGrossProfit = sumMonths(results['Gross Profit']);
//   const ytdDeliveryOverhead = sumMonths(results['Delivery Overhead']);
//   const ytdDeliveryMargin = sumMonths(results['Delivery Margin']);
  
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
  
//   // Optional YTD
//   if (optionalColumns.hasDOH) {
//     const ytdDOH = sumMonths(results['DOH']);
//     results['DOH']['YTD'] = ytdDOH;
//     results['DOH %']['YTD'] = ytdNetRev !== 0 ? (ytdDOH / ytdNetRev) * 100 : 0;
//   }
//   if (optionalColumns.hasDM) {
//     const ytdDM = sumMonths(results['DM']);
//     results['DM']['YTD'] = ytdDM;
//     results['DM %']['YTD'] = ytdNetRev !== 0 ? (ytdDM / ytdNetRev) * 100 : 0;
//   }
  
//   return results;
// };

// /**
//  * Total across ALL data - includes DOH & DM only if available
//  */
// export const calculateTotalAllData = (data) => {
//   console.log('=== CALCULATING TOTAL FOR ALL DATA ===');
  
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
  
//   if (optionalColumns.hasDOH) {
//     results['DOH'] = {};
//     results['DOH %'] = {};
//   }
//   if (optionalColumns.hasDM) {
//     results['DM'] = {};
//     results['DM %'] = {};
//   }
  
//   MONTHS.forEach(month => {
//     const filtered = filterDataByMonth(data, month);
    
//     const netRev = filtered.reduce((sum, row) => {
//       const value = parseFloat(row[columnMappings.netRev]) || 0;
//       return sum + value;
//     }, 0) / 1000;
//     results['Net Revenue'][month] = netRev;
    
//     const billableRows = filtered.filter(row => {
//       const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
//       return val === 'billable';
//     });
//     const cogsBillable = billableRows.reduce((sum, row) => {
//       const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
//       return sum + value;
//     }, 0) / 1000;
//     results['COGS Billable'][month] = cogsBillable;
    
//     const benchRows = filtered.filter(row => {
//       const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
//       return val === 'bench';
//     });
//     const cogsBench = benchRows.reduce((sum, row) => {
//       const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
//       return sum + value;
//     }, 0) / 1000;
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
    
//     const deliveryOverhead = filtered.reduce((sum, row) => {
//       const value = parseFloat(row[columnMappings.poh]) || 0;
//       return sum + value;
//     }, 0) / 1000;
//     results['Delivery Overhead'][month] = deliveryOverhead;
//     results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
//     const deliveryMargin = grossProfit - deliveryOverhead;
//     results['Delivery Margin'][month] = deliveryMargin;
//     results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
    
//     // Optional DOH
//     if (optionalColumns.hasDOH) {
//       const doh = filtered.reduce((sum, row) => {
//         const value = parseFloat(row[columnMappings.doh]) || 0;
//         return sum + value;
//       }, 0) / 1000;
//       results['DOH'][month] = doh;
//       results['DOH %'][month] = netRev !== 0 ? (doh / netRev) * 100 : 0;
//     }
    
//     // Optional DM
//     if (optionalColumns.hasDM) {
//       const dm = filtered.reduce((sum, row) => {
//         const value = parseFloat(row[columnMappings.dm]) || 0;
//         return sum + value;
//       }, 0) / 1000;
//       results['DM'][month] = dm;
//       results['DM %'][month] = netRev !== 0 ? (dm / netRev) * 100 : 0;
//     }
//   });
  
//   // YTD
//   const sumMonths = (obj) => MONTHS.reduce((sum, month) => sum + (obj[month] || 0), 0);
  
//   const ytdNetRev = sumMonths(results['Net Revenue']);
//   const ytdCogsBillable = sumMonths(results['COGS Billable']);
//   const ytdCogsBench = sumMonths(results['COGS Bench']);
//   const ytdTotalCogs = sumMonths(results['Total COGS']);
//   const ytdGrossProfit = sumMonths(results['Gross Profit']);
//   const ytdDeliveryOverhead = sumMonths(results['Delivery Overhead']);
//   const ytdDeliveryMargin = sumMonths(results['Delivery Margin']);
  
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
  
//   if (optionalColumns.hasDOH) {
//     const ytdDOH = sumMonths(results['DOH']);
//     results['DOH']['YTD'] = ytdDOH;
//     results['DOH %']['YTD'] = ytdNetRev !== 0 ? (ytdDOH / ytdNetRev) * 100 : 0;
//   }
//   if (optionalColumns.hasDM) {
//     const ytdDM = sumMonths(results['DM']);
//     results['DM']['YTD'] = ytdDM;
//     results['DM %']['YTD'] = ytdNetRev !== 0 ? (ytdDM / ytdNetRev) * 100 : 0;
//   }
  
//   console.log('=== END TOTAL CALCULATION ===');
//   return results;
// };

// /**
//  * Selective Total - includes DOH & DM only if available
//  */
// export const calculateSelectiveTotalCumulative = (data, selectedPractice, selectedRegion) => {
//   console.log('=== CALCULATING CUMULATIVE SELECTIVE TOTAL ===');
  
//   const filteredData = data.filter(row => {
//     const rowPractice = String(row[columnMappings.practice] || '').trim();
//     const rowRegion = String(row[columnMappings.region] || '').trim();
    
//     if (!rowPractice || !rowRegion || 
//         rowPractice.toLowerCase() === 'nan' || 
//         rowRegion.toLowerCase() === 'nan') {
//       return false;
//     }
    
//     if (selectedPractice && selectedRegion) {
//       return rowPractice === selectedPractice && rowRegion === selectedRegion;
//     } else if (selectedPractice && !selectedRegion) {
//       return rowPractice === selectedPractice;
//     } else if (!selectedPractice && selectedRegion) {
//       return rowRegion === selectedRegion;
//     }
    
//     return false;
//   });
  
//   console.log('Filtered rows count:', filteredData.length);
  
//   const uniqueCombos = new Set();
//   filteredData.forEach(row => {
//     const p = String(row[columnMappings.practice] || '').trim();
//     const r = String(row[columnMappings.region] || '').trim();
//     uniqueCombos.add(`${p} | ${r}`);
//   });
  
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
  
//   if (optionalColumns.hasDOH) {
//     results['DOH'] = {};
//     results['DOH %'] = {};
//   }
//   if (optionalColumns.hasDM) {
//     results['DM'] = {};
//     results['DM %'] = {};
//   }
  
//   MONTHS.forEach(month => {
//     const monthData = filteredData.filter(row => {
//       const rowMonth = String(row[columnMappings.month] || '').trim();
//       return rowMonth === month;
//     });
    
//     const netRev = monthData.reduce((sum, row) => {
//       const value = parseFloat(row[columnMappings.netRev]) || 0;
//       return sum + value;
//     }, 0) / 1000;
//     results['Net Revenue'][month] = netRev;
    
//     const billableRows = monthData.filter(row => {
//       const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
//       return val === 'billable';
//     });
//     const cogsBillable = billableRows.reduce((sum, row) => {
//       const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
//       return sum + value;
//     }, 0) / 1000;
//     results['COGS Billable'][month] = cogsBillable;
    
//     const benchRows = monthData.filter(row => {
//       const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
//       return val === 'bench';
//     });
//     const cogsBench = benchRows.reduce((sum, row) => {
//       const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
//       return sum + value;
//     }, 0) / 1000;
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
    
//     const deliveryOverhead = monthData.reduce((sum, row) => {
//       const value = parseFloat(row[columnMappings.poh]) || 0;
//       return sum + value;
//     }, 0) / 1000;
//     results['Delivery Overhead'][month] = deliveryOverhead;
//     results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
//     const deliveryMargin = grossProfit - deliveryOverhead;
//     results['Delivery Margin'][month] = deliveryMargin;
//     results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
    
//     // Optional DOH
//     if (optionalColumns.hasDOH) {
//       const doh = monthData.reduce((sum, row) => {
//         const value = parseFloat(row[columnMappings.doh]) || 0;
//         return sum + value;
//       }, 0) / 1000;
//       results['DOH'][month] = doh;
//       results['DOH %'][month] = netRev !== 0 ? (doh / netRev) * 100 : 0;
//     }
    
//     // Optional DM
//     if (optionalColumns.hasDM) {
//       const dm = monthData.reduce((sum, row) => {
//         const value = parseFloat(row[columnMappings.dm]) || 0;
//         return sum + value;
//       }, 0) / 1000;
//       results['DM'][month] = dm;
//       results['DM %'][month] = netRev !== 0 ? (dm / netRev) * 100 : 0;
//     }
//   });
  
//   // YTD
//   const sumMonths = (obj) => MONTHS.reduce((sum, month) => sum + (obj[month] || 0), 0);
  
//   const ytdNetRev = sumMonths(results['Net Revenue']);
//   const ytdCogsBillable = sumMonths(results['COGS Billable']);
//   const ytdCogsBench = sumMonths(results['COGS Bench']);
//   const ytdTotalCogs = sumMonths(results['Total COGS']);
//   const ytdGrossProfit = sumMonths(results['Gross Profit']);
//   const ytdDeliveryOverhead = sumMonths(results['Delivery Overhead']);
//   const ytdDeliveryMargin = sumMonths(results['Delivery Margin']);
  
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
  
//   if (optionalColumns.hasDOH) {
//     const ytdDOH = sumMonths(results['DOH']);
//     results['DOH']['YTD'] = ytdDOH;
//     results['DOH %']['YTD'] = ytdNetRev !== 0 ? (ytdDOH / ytdNetRev) * 100 : 0;
//   }
//   if (optionalColumns.hasDM) {
//     const ytdDM = sumMonths(results['DM']);
//     results['DM']['YTD'] = ytdDM;
//     results['DM %']['YTD'] = ytdNetRev !== 0 ? (ytdDM / ytdNetRev) * 100 : 0;
//   }
  
//   console.log('=== END CUMULATIVE CALCULATION ===');
  
//   return {
//     results,
//     includedCombinations: Array.from(uniqueCombos),
//     totalRows: filteredData.length
//   };
// };

// export const formatNumber = (value) => {
//   if (value === null || value === undefined || isNaN(value)) return '-';
//   const numValue = Number(value);
//   if (Math.abs(numValue) < 0.001) return '-';
//   if (numValue < 0) {
//     return `(${Math.abs(numValue).toLocaleString('en-US', { 
//       minimumFractionDigits: 2, maximumFractionDigits: 2 
//     })})`;
//   }
//   return numValue.toLocaleString('en-US', { 
//     minimumFractionDigits: 2, maximumFractionDigits: 2 
//   });
// };

// export const formatPercent = (value) => {
//   if (value === null || value === undefined || isNaN(value)) return '-';
//   const numValue = Number(value);
//   if (Math.abs(numValue) < 0.01) return '-';
//   if (numValue < 0) return `(${Math.abs(numValue).toFixed(1)}%)`;
//   return `${numValue.toFixed(1)}%`;
// };

// export const getAllCombinations = (practices, regions) => {
//   const combinations = [];
//   practices.forEach(practice => {
//     regions.forEach(region => {
//       combinations.push({ practice, region });
//     });
//   });
//   return combinations;
// };
import * as XLSX from 'xlsx';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

let columnMappings = {
  practice: 'Practice',
  region: 'Region',
  month: 'Month',
  netRev: 'Net REV',
  cogsWithoutOverhead: 'COGS w/o Overhead',
  billableBench: 'Billable / Bench',
  poh: 'POH',
  dm: null,
  doh: null
};

let optionalColumns = {
  hasDM: false,
  hasDOH: false
};

export const getOptionalColumns = () => ({ ...optionalColumns });

/**
 * ← NEW: Check if practice is "Licence" (handles all spelling variations)
 */
const isLicencePractice = (practice) => {
  if (!practice) return false;
  const lower = String(practice).toLowerCase().trim();
  return (
    lower === 'licence' || 
    lower === 'license' || 
    lower === 'lisence' || 
    lower === 'liscence' ||
    lower === 'licensing'
  );
};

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
  
  if (rawData.length < 3) {
    throw new Error('Excel file does not contain enough data rows');
  }
  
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
  
  optionalColumns.hasDM = false;
  optionalColumns.hasDOH = false;
  columnMappings.dm = null;
  columnMappings.doh = null;
  
  headers.forEach(header => {
    const headerLower = header.toLowerCase();
    if (headerLower === 'practice') columnMappings.practice = header;
    if (headerLower === 'region') columnMappings.region = header;
    if (headerLower === 'month') columnMappings.month = header;
    if (headerLower === 'net rev' || headerLower === 'net_rev') columnMappings.netRev = header;
    if (headerLower.includes('cogs') && headerLower.includes('overhead')) columnMappings.cogsWithoutOverhead = header;
    if (headerLower.includes('billable')) columnMappings.billableBench = header;
    if (headerLower === 'poh') columnMappings.poh = header;
    if (headerLower === 'dm') {
      columnMappings.dm = header;
      optionalColumns.hasDM = true;
    }
    if (headerLower === 'doh') {
      columnMappings.doh = header;
      optionalColumns.hasDOH = true;
    }
  });
  
  console.log('Column mappings:', columnMappings);
  console.log('Optional columns:', optionalColumns);
  
  const dataRows = rawData.slice(headerRowIndex + 1);
  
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
  
  if (data.length > 0) {
    console.log('Sample data (first 3 rows):');
    data.slice(0, 3).forEach((row, i) => {
      const sample = {
        Practice: row[columnMappings.practice],
        Region: row[columnMappings.region],
        Month: row[columnMappings.month],
        'Net REV': row[columnMappings.netRev],
        'COGS w/o Overhead': row[columnMappings.cogsWithoutOverhead],
        'Billable / Bench': row[columnMappings.billableBench],
        'POH': row[columnMappings.poh]
      };
      if (optionalColumns.hasDM) sample['DM'] = row[columnMappings.dm];
      if (optionalColumns.hasDOH) sample['DOH'] = row[columnMappings.doh];
      console.log(`Row ${i}:`, sample);
    });
  }
  
  const uniqueMonths = [...new Set(data.map(row => row[columnMappings.month]))];
  console.log('Unique Month values:', uniqueMonths);
  console.log('=== END DEBUG ===');
  
  return data;
};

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

export const getFilteredCombinations = (data, selectedPractice, selectedRegion) => {
  if (!data || data.length === 0) return [];
  
  const combinationsSet = new Set();
  
  data.forEach(row => {
    const practice = String(row[columnMappings.practice] || '').trim();
    const region = String(row[columnMappings.region] || '').trim();
    
    if (!practice || !region || practice.toLowerCase() === 'nan' || region.toLowerCase() === 'nan') return;
    
    let matches = false;
    if (selectedPractice && selectedRegion) {
      matches = practice === selectedPractice && region === selectedRegion;
    } else if (selectedPractice && !selectedRegion) {
      matches = practice === selectedPractice;
    } else if (!selectedPractice && selectedRegion) {
      matches = region === selectedRegion;
    }
    
    if (matches) {
      combinationsSet.add(JSON.stringify({ practice, region }));
    }
  });
  
  const combinations = Array.from(combinationsSet).map(str => JSON.parse(str));
  combinations.sort((a, b) => {
    if (a.practice !== b.practice) return a.practice.localeCompare(b.practice);
    return a.region.localeCompare(b.region);
  });
  
  return combinations;
};

const filterData = (data, practice, region, month) => {
  return data.filter(row => {
    const rowPractice = String(row[columnMappings.practice] || '').trim();
    const rowRegion = String(row[columnMappings.region] || '').trim();
    const rowMonth = String(row[columnMappings.month] || '').trim();
    return rowPractice === practice && rowRegion === region && rowMonth === month;
  });
};

const filterDataByMonth = (data, month) => {
  return data.filter(row => {
    const rowMonth = String(row[columnMappings.month] || '').trim();
    return rowMonth === month;
  });
};

export const calculateNetRevenue = (data, practice, region, month) => {
  const filtered = filterData(data, practice, region, month);
  return filtered.reduce((sum, row) => {
    const value = parseFloat(row[columnMappings.netRev]) || 0;
    return sum + value;
  }, 0) / 1000;
};

export const calculateCOGS = (data, practice, region, month) => {
  const filtered = filterData(data, practice, region, month);
  
  const billableRows = filtered.filter(row => {
    const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
    return val === 'billable';
  });
  const cogsBillable = billableRows.reduce((sum, row) => {
    const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
    return sum + value;
  }, 0) / 1000;
  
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

export const calculateDeliveryOverhead = (data, practice, region, month) => {
  const filtered = filterData(data, practice, region, month);
  return filtered.reduce((sum, row) => {
    const value = parseFloat(row[columnMappings.poh]) || 0;
    return sum + value;
  }, 0) / 1000;
};

/**
 * UPDATED: Calculate all metrics — Licence practice: GP = Net Revenue
 */
export const calculateAllMonths = (data, practice, region) => {
  // ← Check if this practice is "Licence"
  const isLicence = isLicencePractice(practice);
  
  if (isLicence) {
    console.log(`⚡ Practice "${practice}" is LICENCE → GP = Net Revenue (no COGS subtracted)`);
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
  
  if (optionalColumns.hasDOH) {
    results['DOH'] = {};
    results['DOH %'] = {};
  }
  if (optionalColumns.hasDM) {
    results['DM'] = {};
    results['DM %'] = {};
  }
  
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
    
    // ← LICENCE LOGIC: GP = Net Rev for licence, else GP = Net Rev - Total COGS
    const grossProfit = isLicence ? netRev : (netRev - totalCogs);
    results['Gross Profit'][month] = grossProfit;
    results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
    const deliveryOverhead = calculateDeliveryOverhead(data, practice, region, month);
    results['Delivery Overhead'][month] = deliveryOverhead;
    results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
    const deliveryMargin = grossProfit - deliveryOverhead;
    results['Delivery Margin'][month] = deliveryMargin;
    results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
    
    if (optionalColumns.hasDOH) {
      const filtered = filterData(data, practice, region, month);
      const doh = filtered.reduce((sum, row) => {
        const value = parseFloat(row[columnMappings.doh]) || 0;
        return sum + value;
      }, 0) / 1000;
      results['DOH'][month] = doh;
      results['DOH %'][month] = netRev !== 0 ? (doh / netRev) * 100 : 0;
    }
    
    if (optionalColumns.hasDM) {
      const filtered = filterData(data, practice, region, month);
      const dm = filtered.reduce((sum, row) => {
        const value = parseFloat(row[columnMappings.dm]) || 0;
        return sum + value;
      }, 0) / 1000;
      results['DM'][month] = dm;
      results['DM %'][month] = netRev !== 0 ? (dm / netRev) * 100 : 0;
    }
  });
  
  // YTD
  const sumMonths = (obj) => MONTHS.reduce((sum, month) => sum + (obj[month] || 0), 0);
  
  const ytdNetRev = sumMonths(results['Net Revenue']);
  const ytdCogsBillable = sumMonths(results['COGS Billable']);
  const ytdCogsBench = sumMonths(results['COGS Bench']);
  const ytdTotalCogs = sumMonths(results['Total COGS']);
  const ytdGrossProfit = sumMonths(results['Gross Profit']);
  const ytdDeliveryOverhead = sumMonths(results['Delivery Overhead']);
  const ytdDeliveryMargin = sumMonths(results['Delivery Margin']);
  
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
  
  if (optionalColumns.hasDOH) {
    const ytdDOH = sumMonths(results['DOH']);
    results['DOH']['YTD'] = ytdDOH;
    results['DOH %']['YTD'] = ytdNetRev !== 0 ? (ytdDOH / ytdNetRev) * 100 : 0;
  }
  if (optionalColumns.hasDM) {
    const ytdDM = sumMonths(results['DM']);
    results['DM']['YTD'] = ytdDM;
    results['DM %']['YTD'] = ytdNetRev !== 0 ? (ytdDM / ytdNetRev) * 100 : 0;
  }
  
  return results;
};

/**
 * UPDATED: Total across ALL data — handles Licence GP = Net Rev
 */
export const calculateTotalAllData = (data) => {
  console.log('=== CALCULATING TOTAL FOR ALL DATA ===');
  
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
  
  if (optionalColumns.hasDOH) {
    results['DOH'] = {};
    results['DOH %'] = {};
  }
  if (optionalColumns.hasDM) {
    results['DM'] = {};
    results['DM %'] = {};
  }
  
  MONTHS.forEach(month => {
    const filtered = filterDataByMonth(data, month);
    
    // Separate licence and non-licence rows
    const licenceRows = filtered.filter(row => 
      isLicencePractice(String(row[columnMappings.practice] || '').trim())
    );
    const nonLicenceRows = filtered.filter(row => 
      !isLicencePractice(String(row[columnMappings.practice] || '').trim())
    );
    
    // Net Revenue (all rows)
    const netRev = filtered.reduce((sum, row) => {
      const value = parseFloat(row[columnMappings.netRev]) || 0;
      return sum + value;
    }, 0) / 1000;
    results['Net Revenue'][month] = netRev;
    
    // COGS Billable (all rows for display)
    const billableRows = filtered.filter(row => {
      const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
      return val === 'billable';
    });
    const cogsBillable = billableRows.reduce((sum, row) => {
      const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
      return sum + value;
    }, 0) / 1000;
    results['COGS Billable'][month] = cogsBillable;
    
    // COGS Bench (all rows for display)
    const benchRows = filtered.filter(row => {
      const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
      return val === 'bench';
    });
    const cogsBench = benchRows.reduce((sum, row) => {
      const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
      return sum + value;
    }, 0) / 1000;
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
    
    // ← LICENCE LOGIC FOR CUMULATIVE GP:
    // Licence rows: GP contribution = their Net Rev (no COGS subtracted)
    // Non-licence rows: GP contribution = their Net Rev - their COGS
    const licenceNetRev = licenceRows.reduce((sum, row) => {
      const value = parseFloat(row[columnMappings.netRev]) || 0;
      return sum + value;
    }, 0) / 1000;
    
    const nonLicenceNetRev = nonLicenceRows.reduce((sum, row) => {
      const value = parseFloat(row[columnMappings.netRev]) || 0;
      return sum + value;
    }, 0) / 1000;
    
    const nonLicenceCogs = nonLicenceRows.reduce((sum, row) => {
      const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
      return sum + value;
    }, 0) / 1000;
    
    // GP = Licence Net Rev + (Non-Licence Net Rev - Non-Licence COGS)
    const grossProfit = licenceNetRev + (nonLicenceNetRev - nonLicenceCogs);
    results['Gross Profit'][month] = grossProfit;
    results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
    // Delivery Overhead (all rows)
    const deliveryOverhead = filtered.reduce((sum, row) => {
      const value = parseFloat(row[columnMappings.poh]) || 0;
      return sum + value;
    }, 0) / 1000;
    results['Delivery Overhead'][month] = deliveryOverhead;
    results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
    // Delivery Margin uses the licence-aware GP
    const deliveryMargin = grossProfit - deliveryOverhead;
    results['Delivery Margin'][month] = deliveryMargin;
    results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
    
    if (optionalColumns.hasDOH) {
      const doh = filtered.reduce((sum, row) => {
        const value = parseFloat(row[columnMappings.doh]) || 0;
        return sum + value;
      }, 0) / 1000;
      results['DOH'][month] = doh;
      results['DOH %'][month] = netRev !== 0 ? (doh / netRev) * 100 : 0;
    }
    
    if (optionalColumns.hasDM) {
      const dm = filtered.reduce((sum, row) => {
        const value = parseFloat(row[columnMappings.dm]) || 0;
        return sum + value;
      }, 0) / 1000;
      results['DM'][month] = dm;
      results['DM %'][month] = netRev !== 0 ? (dm / netRev) * 100 : 0;
    }
  });
  
  // YTD
  const sumMonths = (obj) => MONTHS.reduce((sum, month) => sum + (obj[month] || 0), 0);
  
  const ytdNetRev = sumMonths(results['Net Revenue']);
  const ytdCogsBillable = sumMonths(results['COGS Billable']);
  const ytdCogsBench = sumMonths(results['COGS Bench']);
  const ytdTotalCogs = sumMonths(results['Total COGS']);
  const ytdGrossProfit = sumMonths(results['Gross Profit']);
  const ytdDeliveryOverhead = sumMonths(results['Delivery Overhead']);
  const ytdDeliveryMargin = sumMonths(results['Delivery Margin']);
  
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
  
  if (optionalColumns.hasDOH) {
    const ytdDOH = sumMonths(results['DOH']);
    results['DOH']['YTD'] = ytdDOH;
    results['DOH %']['YTD'] = ytdNetRev !== 0 ? (ytdDOH / ytdNetRev) * 100 : 0;
  }
  if (optionalColumns.hasDM) {
    const ytdDM = sumMonths(results['DM']);
    results['DM']['YTD'] = ytdDM;
    results['DM %']['YTD'] = ytdNetRev !== 0 ? (ytdDM / ytdNetRev) * 100 : 0;
  }
  
  console.log('=== END TOTAL CALCULATION ===');
  return results;
};

/**
 * UPDATED: Selective Total Cumulative — handles Licence GP = Net Rev
 */
export const calculateSelectiveTotalCumulative = (data, selectedPractice, selectedRegion) => {
  console.log('=== CALCULATING CUMULATIVE SELECTIVE TOTAL ===');
  
  const filteredData = data.filter(row => {
    const rowPractice = String(row[columnMappings.practice] || '').trim();
    const rowRegion = String(row[columnMappings.region] || '').trim();
    
    if (!rowPractice || !rowRegion || 
        rowPractice.toLowerCase() === 'nan' || 
        rowRegion.toLowerCase() === 'nan') {
      return false;
    }
    
    if (selectedPractice && selectedRegion) {
      return rowPractice === selectedPractice && rowRegion === selectedRegion;
    } else if (selectedPractice && !selectedRegion) {
      return rowPractice === selectedPractice;
    } else if (!selectedPractice && selectedRegion) {
      return rowRegion === selectedRegion;
    }
    
    return false;
  });
  
  console.log('Filtered rows count:', filteredData.length);
  
  const uniqueCombos = new Set();
  filteredData.forEach(row => {
    const p = String(row[columnMappings.practice] || '').trim();
    const r = String(row[columnMappings.region] || '').trim();
    uniqueCombos.add(`${p} | ${r}`);
  });
  
  // Check if ALL filtered data is for a single licence practice
  const isSingleLicencePractice = selectedPractice && isLicencePractice(selectedPractice);
  
  if (isSingleLicencePractice) {
    console.log(`⚡ Selected practice "${selectedPractice}" is LICENCE → GP = Net Revenue`);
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
  
  if (optionalColumns.hasDOH) {
    results['DOH'] = {};
    results['DOH %'] = {};
  }
  if (optionalColumns.hasDM) {
    results['DM'] = {};
    results['DM %'] = {};
  }
  
  MONTHS.forEach(month => {
    const monthData = filteredData.filter(row => {
      const rowMonth = String(row[columnMappings.month] || '').trim();
      return rowMonth === month;
    });
    
    // Separate licence and non-licence rows
    const licenceRows = monthData.filter(row => 
      isLicencePractice(String(row[columnMappings.practice] || '').trim())
    );
    const nonLicenceRows = monthData.filter(row => 
      !isLicencePractice(String(row[columnMappings.practice] || '').trim())
    );
    
    // Net Revenue (all rows)
    const netRev = monthData.reduce((sum, row) => {
      const value = parseFloat(row[columnMappings.netRev]) || 0;
      return sum + value;
    }, 0) / 1000;
    results['Net Revenue'][month] = netRev;
    
    // COGS Billable (all rows for display)
    const billableRows = monthData.filter(row => {
      const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
      return val === 'billable';
    });
    const cogsBillable = billableRows.reduce((sum, row) => {
      const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
      return sum + value;
    }, 0) / 1000;
    results['COGS Billable'][month] = cogsBillable;
    
    // COGS Bench (all rows for display)
    const benchRows = monthData.filter(row => {
      const val = String(row[columnMappings.billableBench] || '').trim().toLowerCase();
      return val === 'bench';
    });
    const cogsBench = benchRows.reduce((sum, row) => {
      const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
      return sum + value;
    }, 0) / 1000;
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
    
    // ← LICENCE LOGIC FOR CUMULATIVE GP:
    let grossProfit;
    
    if (isSingleLicencePractice) {
      // If selected practice is licence → GP = Net Rev
      grossProfit = netRev;
    } else {
      // Mixed practices or non-licence:
      // Licence rows: GP = their Net Rev
      // Non-licence rows: GP = their Net Rev - their COGS
      const licenceNetRev = licenceRows.reduce((sum, row) => {
        const value = parseFloat(row[columnMappings.netRev]) || 0;
        return sum + value;
      }, 0) / 1000;
      
      const nonLicenceNetRev = nonLicenceRows.reduce((sum, row) => {
        const value = parseFloat(row[columnMappings.netRev]) || 0;
        return sum + value;
      }, 0) / 1000;
      
      const nonLicenceCogs = nonLicenceRows.reduce((sum, row) => {
        const value = parseFloat(row[columnMappings.cogsWithoutOverhead]) || 0;
        return sum + value;
      }, 0) / 1000;
      
      grossProfit = licenceNetRev + (nonLicenceNetRev - nonLicenceCogs);
    }
    
    results['Gross Profit'][month] = grossProfit;
    results['Gross Profit %'][month] = netRev !== 0 ? (grossProfit / netRev) * 100 : 0;
    
    // Delivery Overhead (all rows)
    const deliveryOverhead = monthData.reduce((sum, row) => {
      const value = parseFloat(row[columnMappings.poh]) || 0;
      return sum + value;
    }, 0) / 1000;
    results['Delivery Overhead'][month] = deliveryOverhead;
    results['Delivery Overhead %'][month] = netRev !== 0 ? (deliveryOverhead / netRev) * 100 : 0;
    
    // Delivery Margin uses licence-aware GP
    const deliveryMargin = grossProfit - deliveryOverhead;
    results['Delivery Margin'][month] = deliveryMargin;
    results['Delivery Margin %'][month] = netRev !== 0 ? (deliveryMargin / netRev) * 100 : 0;
    
    if (optionalColumns.hasDOH) {
      const doh = monthData.reduce((sum, row) => {
        const value = parseFloat(row[columnMappings.doh]) || 0;
        return sum + value;
      }, 0) / 1000;
      results['DOH'][month] = doh;
      results['DOH %'][month] = netRev !== 0 ? (doh / netRev) * 100 : 0;
    }
    
    if (optionalColumns.hasDM) {
      const dm = monthData.reduce((sum, row) => {
        const value = parseFloat(row[columnMappings.dm]) || 0;
        return sum + value;
      }, 0) / 1000;
      results['DM'][month] = dm;
      results['DM %'][month] = netRev !== 0 ? (dm / netRev) * 100 : 0;
    }
  });
  
  // YTD
  const sumMonths = (obj) => MONTHS.reduce((sum, month) => sum + (obj[month] || 0), 0);
  
  const ytdNetRev = sumMonths(results['Net Revenue']);
  const ytdCogsBillable = sumMonths(results['COGS Billable']);
  const ytdCogsBench = sumMonths(results['COGS Bench']);
  const ytdTotalCogs = sumMonths(results['Total COGS']);
  const ytdGrossProfit = sumMonths(results['Gross Profit']);
  const ytdDeliveryOverhead = sumMonths(results['Delivery Overhead']);
  const ytdDeliveryMargin = sumMonths(results['Delivery Margin']);
  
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
  
  if (optionalColumns.hasDOH) {
    const ytdDOH = sumMonths(results['DOH']);
    results['DOH']['YTD'] = ytdDOH;
    results['DOH %']['YTD'] = ytdNetRev !== 0 ? (ytdDOH / ytdNetRev) * 100 : 0;
  }
  if (optionalColumns.hasDM) {
    const ytdDM = sumMonths(results['DM']);
    results['DM']['YTD'] = ytdDM;
    results['DM %']['YTD'] = ytdNetRev !== 0 ? (ytdDM / ytdNetRev) * 100 : 0;
  }
  
  console.log('=== END CUMULATIVE CALCULATION ===');
  
  return {
    results,
    includedCombinations: Array.from(uniqueCombos),
    totalRows: filteredData.length
  };
};

export const formatNumber = (value) => {
  if (value === null || value === undefined || isNaN(value)) return '-';
  const numValue = Number(value);
  if (Math.abs(numValue) < 0.001) return '-';
  if (numValue < 0) {
    return `(${Math.abs(numValue).toLocaleString('en-US', { 
      minimumFractionDigits: 2, maximumFractionDigits: 2 
    })})`;
  }
  return numValue.toLocaleString('en-US', { 
    minimumFractionDigits: 2, maximumFractionDigits: 2 
  });
};

export const formatPercent = (value) => {
  if (value === null || value === undefined || isNaN(value)) return '-';
  const numValue = Number(value);
  if (Math.abs(numValue) < 0.01) return '-';
  if (numValue < 0) return `(${Math.abs(numValue).toFixed(1)}%)`;
  return `${numValue.toFixed(1)}%`;
};

export const getAllCombinations = (practices, regions) => {
  const combinations = [];
  practices.forEach(practice => {
    regions.forEach(region => {
      combinations.push({ practice, region });
    });
  });
  return combinations;
};