// // import React, { useState, useCallback } from 'react';
// // import * as XLSX from 'xlsx';
// // import FileUpload from './components/FileUpload';
// // import ModeSelection from './components/ModeSelection';
// // import FilterSelection from './components/FilterSelection';
// // import ResultsTable from './components/ResultsTable';
// // import SummaryTable from './components/SummaryTable';
// // import { 
// //   parseExcelData, 
// //   getUniqueValues, 
// //   calculateAllMonths,
// //   getAllCombinations,
// //   getFilteredCombinations,
// //   calculateTotalAllData,
// //   calculateSelectiveTotalCumulative  // Add this import
// // } from './utils/calculations';
// // import './App.css';

// // function App() {
// //   // State management
// //   const [fileName, setFileName] = useState('');
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [data, setData] = useState(null);
// //   const [practices, setPractices] = useState([]);
// //   const [regions, setRegions] = useState([]);
// //   const [selectedMode, setSelectedMode] = useState('selective');
// //   const [selectedPractice, setSelectedPractice] = useState('');
// //   const [selectedRegion, setSelectedRegion] = useState('');
// //   const [results, setResults] = useState([]);
// //   const [resultType, setResultType] = useState('full');
// //   const [error, setError] = useState('');
// //   const [isGenerating, setIsGenerating] = useState(false);

// //   // Handle file upload
// //   const handleFileUpload = useCallback(async (file) => {
// //     if (!file) return;

// //     const validTypes = [
// //       'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
// //       'application/vnd.ms-excel'
// //     ];
    
// //     if (!validTypes.includes(file.type) && !file.name.match(/\.(xlsx|xls)$/i)) {
// //       setError('Please upload a valid Excel file (.xlsx or .xls)');
// //       return;
// //     }

// //     setIsLoading(true);
// //     setError('');
// //     setResults([]);
// //     setSelectedPractice('');
// //     setSelectedRegion('');

// //     // try {
// //     //   const arrayBuffer = await file.arrayBuffer();
// //     //   const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      
// //     //   const parsedData = parseExcelData(workbook);
// //     //   const { practices: extractedPractices, regions: extractedRegions } = getUniqueValues(parsedData);
      
// //     //   if (extractedPractices.length === 0 || extractedRegions.length === 0) {
// //     //     throw new Error('Could not find Practice or Region data in the Excel file');
// //     //   }

// //     //   setData(parsedData);
// //     //   setPractices(extractedPractices);
// //     //   setRegions(extractedRegions);
// //     //   setFileName(file.name);
// //     // } catch (err) {
// //     //   setError(`Error processing file: ${err.message}`);
// //     //   console.error('File processing error:', err);
// //     // } finally {
// //     //   setIsLoading(false);
// //     // }
// //     try {
// //   const arrayBuffer = await file.arrayBuffer();
// //   const workbook = XLSX.read(arrayBuffer, { type: 'array' });
  
// //   const parsedData = parseExcelData(workbook);
  
// //   console.log('Parsed data length:', parsedData.length);
// //   console.log('Column mappings attached:', parsedData._columnMappings);
  
// //   const { practices: extractedPractices, regions: extractedRegions } = getUniqueValues(parsedData);
  
// //   console.log('Extracted practices:', extractedPractices);
// //   console.log('Extracted regions:', extractedRegions);
  
// //   if (extractedPractices.length === 0 || extractedRegions.length === 0) {
// //     // More detailed error message
// //     const mappings = parsedData._columnMappings || {};
// //     let errorMsg = 'Could not find Practice or Region data. ';
    
// //     if (!mappings.practice) {
// //       errorMsg += 'Practice column not found in headers. ';
// //     }
// //     if (!mappings.region) {
// //       errorMsg += 'Region column not found in headers. ';
// //     }
// //     if (mappings.practice && mappings.region) {
// //       errorMsg += 'Columns found but no valid data values extracted. Check if rows have data in these columns.';
// //     }
    
// //     throw new Error(errorMsg);
// //   }

// //   setData(parsedData);
// //   setPractices(extractedPractices);
// //   setRegions(extractedRegions);
// //   setFileName(file.name);
// // } catch (err) {
// //   setError(`Error processing file: ${err.message}`);
// //   console.error('File processing error:', err);
// // } finally {
// //   setIsLoading(false);
// // }
// //   }, []);

// //   // Handle mode change
// //   const handleModeChange = useCallback((mode) => {
// //     setSelectedMode(mode);
// //     setResults([]);
// //     setSelectedPractice('');
// //     setSelectedRegion('');
// //   }, []);

// //   // Generate report for SELECTIVE mode (Full detailed report)
// //   const handleGenerateSelectiveReport = useCallback(() => {
// //     if (!data) return;
    
// //     if (!selectedPractice && !selectedRegion) {
// //       setError('Please select at least one filter (Practice or Region)');
// //       return;
// //     }

// //     setIsGenerating(true);
// //     setError('');

// //     try {
// //       const combinations = getFilteredCombinations(data, selectedPractice, selectedRegion);
      
// //       if (combinations.length === 0) {
// //         setError('No data found for the selected filter(s)');
// //         setIsGenerating(false);
// //         return;
// //       }

// //       const allResults = combinations.map(({ practice, region }) => ({
// //         practice,
// //         region,
// //         data: calculateAllMonths(data, practice, region)
// //       }));

// //       setResults(allResults);
// //       setResultType('full');
// //     } catch (err) {
// //       setError(`Error generating report: ${err.message}`);
// //       console.error('Report generation error:', err);
// //     } finally {
// //       setIsGenerating(false);
// //     }
// //   }, [data, selectedPractice, selectedRegion]);

// //   // Generate report for COLLECTIVE mode (All combinations - Full report)
// //   const handleGenerateCollectiveReport = useCallback(() => {
// //     if (!data || practices.length === 0 || regions.length === 0) return;

// //     setIsGenerating(true);
// //     setError('');

// //     try {
// //       const combinations = getAllCombinations(practices, regions);
// //       const allResults = combinations.map(({ practice, region }) => ({
// //         practice,
// //         region,
// //         data: calculateAllMonths(data, practice, region)
// //       }));
// //       setResults(allResults);
// //       setResultType('full');
// //     } catch (err) {
// //       setError(`Error generating reports: ${err.message}`);
// //       console.error('Collective report generation error:', err);
// //     } finally {
// //       setIsGenerating(false);
// //     }
// //   }, [data, practices, regions]);

// //   // Generate report for TOTAL mode (All data - Summary view)
// //   const handleGenerateTotalReport = useCallback(() => {
// //     if (!data) return;

// //     setIsGenerating(true);
// //     setError('');

// //     try {
// //       const totalResults = calculateTotalAllData(data);
// //       setResults([{
// //         type: 'total',
// //         title: 'Overall Total',
// //         subtitle: 'All Practices & All Regions',
// //         data: totalResults
// //       }]);
// //       setResultType('summary');
// //     } catch (err) {
// //       setError(`Error generating report: ${err.message}`);
// //       console.error('Report generation error:', err);
// //     } finally {
// //       setIsGenerating(false);
// //     }
// //   }, [data]);

// //   // Generate report for SELECTIVE TOTAL mode (Filtered - CUMULATIVE Summary view)
// //   const handleGenerateSelectiveTotalReport = useCallback(() => {
// //     if (!data) return;
    
// //     if (!selectedPractice && !selectedRegion) {
// //       setError('Please select at least one filter (Practice or Region)');
// //       return;
// //     }

// //     setIsGenerating(true);
// //     setError('');

// //     try {
// //       // Calculate cumulative totals for all matching combinations
// //       const { results: cumulativeResults, includedCombinations, totalRows } = 
// //         calculateSelectiveTotalCumulative(data, selectedPractice, selectedRegion);
      
// //       if (totalRows === 0) {
// //         setError('No data found for the selected filter(s)');
// //         setIsGenerating(false);
// //         return;
// //       }

// //       // Build subtitle showing what's included
// //       let subtitle = '';
// //       if (selectedPractice && selectedRegion) {
// //         subtitle = `Practice: ${selectedPractice} | Region: ${selectedRegion}`;
// //       } else if (selectedPractice) {
// //         subtitle = `Practice: ${selectedPractice} (All Regions)`;
// //       } else if (selectedRegion) {
// //         subtitle = `Region: ${selectedRegion} (All Practices)`;
// //       }

// //       // Single consolidated result
// //       setResults([{
// //         type: 'selectiveTotal',
// //         title: 'Selective Total (Cumulative)',
// //         subtitle: subtitle,
// //         includedCombinations: includedCombinations,
// //         totalRows: totalRows,
// //         data: cumulativeResults
// //       }]);
// //       setResultType('summary');
// //     } catch (err) {
// //       setError(`Error generating report: ${err.message}`);
// //       console.error('Report generation error:', err);
// //     } finally {
// //       setIsGenerating(false);
// //     }
// //   }, [data, selectedPractice, selectedRegion]);

// //   // Reset application
// //   const handleReset = useCallback(() => {
// //     setFileName('');
// //     setData(null);
// //     setPractices([]);
// //     setRegions([]);
// //     setSelectedMode('selective');
// //     setSelectedPractice('');
// //     setSelectedRegion('');
// //     setResults([]);
// //     setResultType('full');
// //     setError('');
// //   }, []);

// //   return (
// //     <div className="app">
// //       <header className="app-header">
// //         <div className="header-content">
// //           <h1 className="app-title">
// //             <span className="title-icon">📊</span>
// //             Finance Report Tool
// //           </h1>
// //           <p className="app-subtitle">
// //             Upload your Excel file and generate comprehensive financial reports
// //           </p>
// //         </div>
// //       </header>

// //       <main className="app-main">
// //         <div className="container">
// //           {/* Error Display */}
// //           {error && (
// //             <div className="error-banner">
// //               <span className="error-icon">⚠️</span>
// //               <span>{error}</span>
// //               <button className="error-close" onClick={() => setError('')}>×</button>
// //             </div>
// //           )}

// //           {/* Step 1: File Upload */}
// //           <section className="section">
// //             <div className="section-header">
// //               <span className="step-badge">1</span>
// //               <h2>Upload Excel File</h2>
// //             </div>
// //             <FileUpload 
// //               onFileUpload={handleFileUpload} 
// //               fileName={fileName}
// //               isLoading={isLoading}
// //             />
// //           </section>

// //           {/* Step 2: Mode Selection */}
// //           {data && (
// //             <section className="section">
// //               <div className="section-header">
// //                 <span className="step-badge">2</span>
// //                 <h2>Choose Report Type</h2>
// //               </div>
// //               <ModeSelection 
// //                 selectedMode={selectedMode}
// //                 onModeChange={handleModeChange}
// //               />
// //             </section>
// //           )}

// //           {/* Step 3A: Selective Mode - Filter Selection (Full Report) */}
// //           {data && selectedMode === 'selective' && (
// //             <section className="section">
// //               <div className="section-header">
// //                 <span className="step-badge">3</span>
// //                 <h2>Select Filters (Full Report)</h2>
// //               </div>
// //               <FilterSelection
// //                 practices={practices}
// //                 regions={regions}
// //                 selectedPractice={selectedPractice}
// //                 selectedRegion={selectedRegion}
// //                 onPracticeChange={setSelectedPractice}
// //                 onRegionChange={setSelectedRegion}
// //                 onGenerateReport={handleGenerateSelectiveReport}
// //               />
// //             </section>
// //           )}

// //           {/* Step 3B: Collective Mode - Generate All (Full Report) */}
// //           {data && selectedMode === 'collective' && (
// //             <section className="section">
// //               <div className="section-header">
// //                 <span className="step-badge">3</span>
// //                 <h2>Generate All Reports (Full Report)</h2>
// //               </div>
// //               <div className="collective-info">
// //                 <div className="info-card">
// //                   <div className="info-icon">📋</div>
// //                   <div className="info-content">
// //                     <h4>Collective Report</h4>
// //                     <p>
// //                       This will generate <strong>{practices.length * regions.length}</strong> full detailed reports
// //                       ({practices.length} practices × {regions.length} regions)
// //                     </p>
// //                   </div>
// //                 </div>
// //                 <button 
// //                   className={`generate-all-button ${isGenerating ? 'loading' : ''}`}
// //                   onClick={handleGenerateCollectiveReport}
// //                   disabled={isGenerating}
// //                 >
// //                   {isGenerating ? (
// //                     <>
// //                       <span className="button-spinner"></span>
// //                       Generating Reports...
// //                     </>
// //                   ) : (
// //                     <>
// //                       <span className="button-icon">🚀</span>
// //                       Generate All Reports
// //                     </>
// //                   )}
// //                 </button>
// //               </div>
// //             </section>
// //           )}

// //           {/* Step 3C: Total Mode - Generate Total (Summary View) */}
// //           {data && selectedMode === 'total' && (
// //             <section className="section">
// //               <div className="section-header">
// //                 <span className="step-badge">3</span>
// //                 <h2>Generate Total Report (Summary View)</h2>
// //               </div>
// //               <div className="total-info">
// //                 <div className="info-card info-card-total">
// //                   <div className="info-icon">📊</div>
// //                   <div className="info-content">
// //                     <h4>Total Report</h4>
// //                     <p>
// //                       Calculate the overall net total of <strong>ALL</strong> data 
// //                       across all practices and regions in a summary view.
// //                     </p>
// //                   </div>
// //                 </div>
// //                 <button 
// //                   className={`generate-total-button ${isGenerating ? 'loading' : ''}`}
// //                   onClick={handleGenerateTotalReport}
// //                   disabled={isGenerating}
// //                 >
// //                   {isGenerating ? (
// //                     <>
// //                       <span className="button-spinner"></span>
// //                       Generating...
// //                     </>
// //                   ) : (
// //                     <>
// //                       <span className="button-icon">📊</span>
// //                       Generate Total Report
// //                     </>
// //                   )}
// //                 </button>
// //               </div>
// //             </section>
// //           )}

// //           {/* Step 3D: Selective Total Mode - Filter Selection (Cumulative Summary View) */}
// //           {data && selectedMode === 'selectiveTotal' && (
// //             <section className="section">
// //               <div className="section-header">
// //                 <span className="step-badge">3</span>
// //                 <h2>Select Filters (Cumulative Summary View)</h2>
// //               </div>
// //               <FilterSelection
// //                 practices={practices}
// //                 regions={regions}
// //                 selectedPractice={selectedPractice}
// //                 selectedRegion={selectedRegion}
// //                 onPracticeChange={setSelectedPractice}
// //                 onRegionChange={setSelectedRegion}
// //                 onGenerateReport={handleGenerateSelectiveTotalReport}
// //               />
// //             </section>
// //           )}

// //           {/* Results Display */}
// //           {results.length > 0 && (
// //             <section className="section results-section">
// //               <div className="section-header">
// //                 <span className="step-badge">✓</span>
// //                 <h2>Generated Reports</h2>
// //                 <span className="results-count">{results.length} report(s)</span>
// //                 <span className={`results-type-badge ${resultType}`}>
// //                   {resultType === 'full' ? '📄 Full Report' : '📊 Summary View'}
// //                 </span>
// //               </div>
              
// //               {resultType === 'full' ? (
// //                 // Full Detailed Reports (Selective & Collective)
// //                 results.map((result, index) => (
// //                   <ResultsTable
// //                     key={`${result.practice}-${result.region}`}
// //                     results={result.data}
// //                     practice={result.practice}
// //                     region={result.region}
// //                     comboNumber={results.length > 1 ? index + 1 : null}
// //                     totalCombos={results.length > 1 ? results.length : null}
// //                   />
// //                 ))
// //               ) : (
// //                 // Summary Reports (Total & Selective Total)
// //                 results.map((result, index) => (
// //                   <SummaryTable
// //                     key={result.type === 'total' ? 'total' : 'selectiveTotal'}
// //                     results={result.data}
// //                     title={result.title}
// //                     subtitle={result.subtitle}
// //                     includedCombinations={result.includedCombinations}
// //                     totalRows={result.totalRows}
// //                     comboNumber={results.length > 1 ? index + 1 : null}
// //                     totalCombos={results.length > 1 ? results.length : null}
// //                   />
// //                 ))
// //               )}
// //             </section>
// //           )}

// //           {/* Reset Button */}
// //           {data && (
// //             <div className="reset-container">
// //               <button className="reset-button" onClick={handleReset}>
// //                 <span>🔄</span> Start Over
// //               </button>
// //             </div>
// //           )}
// //         </div>
// //       </main>

// //       <footer className="app-footer">
// //         <p>Finance Report Tool v1.0 • Built with React</p>
// //       </footer>
// //     </div>
// //   );
// // }

// // export default App;
// import React, { useState, useCallback } from 'react';
// import * as XLSX from 'xlsx';
// import FileUpload from './components/FileUpload';
// import ModeSelection from './components/ModeSelection';
// import FilterSelection from './components/FilterSelection';
// import ResultsTable from './components/ResultsTable';
// import SummaryTable from './components/SummaryTable';
// import { 
//   parseExcelData, 
//   getUniqueValues, 
//   calculateAllMonths,
//   getAllCombinations,
//   getFilteredCombinations,
//   calculateTotalAllData,
//   calculateSelectiveTotalCumulative
// } from './utils/calculations';
// import './App.css';

// function App() {
//   // State management
//   const [fileName, setFileName] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [data, setData] = useState(null);
//   const [practices, setPractices] = useState([]);
//   const [regions, setRegions] = useState([]);
//   const [selectedMode, setSelectedMode] = useState('selective');
//   const [selectedPractice, setSelectedPractice] = useState('');
//   const [selectedRegion, setSelectedRegion] = useState('');
//   const [results, setResults] = useState([]);
//   const [resultType, setResultType] = useState('full');
//   const [error, setError] = useState('');
//   const [isGenerating, setIsGenerating] = useState(false);

//   // Handle file upload
//   const handleFileUpload = useCallback(async (file) => {
//     if (!file) return;

//     const validTypes = [
//       'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
//       'application/vnd.ms-excel'
//     ];
    
//     if (!validTypes.includes(file.type) && !file.name.match(/\.(xlsx|xls)$/i)) {
//       setError('Please upload a valid Excel file (.xlsx or .xls)');
//       return;
//     }

//     setIsLoading(true);
//     setError('');
//     setResults([]);
//     setSelectedPractice('');
//     setSelectedRegion('');

//     try {
//       const arrayBuffer = await file.arrayBuffer();
//       const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      
//       const parsedData = parseExcelData(workbook);
      
//       console.log('Parsed data length:', parsedData.length);
      
//       const { practices: extractedPractices, regions: extractedRegions } = getUniqueValues(parsedData);
      
//       console.log('Extracted practices:', extractedPractices.length);
//       console.log('Extracted regions:', extractedRegions.length);
      
//       if (extractedPractices.length === 0 || extractedRegions.length === 0) {
//         throw new Error('Could not find valid Practice or Region data in the Excel file. Please check that your file contains these columns with data.');
//       }

//       setData(parsedData);
//       setPractices(extractedPractices);
//       setRegions(extractedRegions);
//       setFileName(file.name);
//     } catch (err) {
//       setError(`Error processing file: ${err.message}`);
//       console.error('File processing error:', err);
//     } finally {
//       setIsLoading(false);
//     }
//   }, []);

//   // Handle mode change
//   const handleModeChange = useCallback((mode) => {
//     setSelectedMode(mode);
//     setResults([]);
//     setSelectedPractice('');
//     setSelectedRegion('');
//   }, []);

//   // Generate report for SELECTIVE mode (Full detailed report)
//   // const handleGenerateSelectiveReport = useCallback(() => {
//   //   if (!data) return;
    
//   //   if (!selectedPractice && !selectedRegion) {
//   //     setError('Please select at least one filter (Practice or Region)');
//   //     return;
//   //   }

//   //   setIsGenerating(true);
//   //   setError('');

//   //   try {
//   //     const combinations = getFilteredCombinations(data, selectedPractice, selectedRegion);
      
//   //     if (combinations.length === 0) {
//   //       setError('No data found for the selected filter(s)');
//   //       setIsGenerating(false);
//   //       return;
//   //     }

//   //     const allResults = combinations.map(({ practice, region }) => ({
//   //       practice,
//   //       region,
//   //       data: calculateAllMonths(data, practice, region)
//   //     }));

//   //     setResults(allResults);
//   //     setResultType('full');
//   //   } catch (err) {
//   //     setError(`Error generating report: ${err.message}`);
//   //     console.error('Report generation error:', err);
//   //   } finally {
//   //     setIsGenerating(false);
//   //   }
//   // }, [data, selectedPractice, selectedRegion]);

//   const handleGenerateSelectiveReport = useCallback(() => {
//     if (!data) return;
    
//     if (!selectedPractice && !selectedRegion) {
//       setError('Please select at least one filter (Practice or Region)');
//       return;
//     }

//     setIsGenerating(true);
//     setError('');
//     setResults([]);          // ← CLEAR old results immediately

//     try {
//       const combinations = getFilteredCombinations(data, selectedPractice, selectedRegion);
      
//       if (combinations.length === 0) {
//         setError('No data found for the selected filter(s). Please check your Practice and Region selection.');
//         setResults([]);      // ← Ensure results stay cleared
//         setIsGenerating(false);
//         return;
//       }

//       const allResults = combinations.map(({ practice, region }) => ({
//         practice,
//         region,
//         data: calculateAllMonths(data, practice, region)
//       }));

//       // Check if all results have zero data
//       const hasData = allResults.some(result => {
//         const netRev = result.data['Net Revenue']?.['YTD'] || 0;
//         return Math.abs(netRev) > 0.001;
//       });

//       if (!hasData) {
//         setError('No data found for the selected filter(s). All values are zero for this combination.');
//         setResults([]);
//         setIsGenerating(false);
//         return;
//       }

//       setResults(allResults);
//       setResultType('full');
//     } catch (err) {
//       setError(`Error generating report: ${err.message}`);
//       setResults([]);        // ← Clear on error too
//       console.error('Report generation error:', err);
//     } finally {
//       setIsGenerating(false);
//     }
//   }, [data, selectedPractice, selectedRegion]);

//   // Generate report for COLLECTIVE mode (All combinations - Full report)
//   const handleGenerateCollectiveReport = useCallback(() => {
//     if (!data || practices.length === 0 || regions.length === 0) return;

//     setIsGenerating(true);
//     setError('');
//     setResults([]);
//     try {
//       const combinations = getAllCombinations(practices, regions);
//       const allResults = combinations.map(({ practice, region }) => ({
//         practice,
//         region,
//         data: calculateAllMonths(data, practice, region)
//       }));
//       setResults(allResults);
//       setResultType('full');
//     } catch (err) {
//       setError(`Error generating reports: ${err.message}`);
//       console.error('Collective report generation error:', err);
//     } finally {
//       setIsGenerating(false);
//     }
//   }, [data, practices, regions]);

//   // Generate report for TOTAL mode (All data - Summary view)
//   const handleGenerateTotalReport = useCallback(() => {
//     if (!data) return;

//     setIsGenerating(true);
//     setError('');

//     try {
//       const totalResults = calculateTotalAllData(data);
//       setResults([{
//         type: 'total',
//         title: 'Overall Total',
//         subtitle: 'All Practices & All Regions',
//         data: totalResults
//       }]);
//       setResultType('summary');
//     } catch (err) {
//       setError(`Error generating report: ${err.message}`);
//       console.error('Report generation error:', err);
//     } finally {
//       setIsGenerating(false);
//     }
//   }, [data]);

//   // Generate report for SELECTIVE TOTAL mode (Filtered - CUMULATIVE Summary view)
//   // const handleGenerateSelectiveTotalReport = useCallback(() => {
//   //   if (!data) return;
    
//   //   if (!selectedPractice && !selectedRegion) {
//   //     setError('Please select at least one filter (Practice or Region)');
//   //     return;
//   //   }

//   //   setIsGenerating(true);
//   //   setError('');

//   //   try {
//   //     // Calculate cumulative totals for all matching combinations
//   //     const { results: cumulativeResults, includedCombinations, totalRows } = 
//   //       calculateSelectiveTotalCumulative(data, selectedPractice, selectedRegion);
      
//   //     if (totalRows === 0) {
//   //       setError('No data found for the selected filter(s)');
//   //       setIsGenerating(false);
//   //       return;
//   //     }

//   //     // Build subtitle showing what's included
//   //     let subtitle = '';
//   //     if (selectedPractice && selectedRegion) {
//   //       subtitle = `Practice: ${selectedPractice} | Region: ${selectedRegion}`;
//   //     } else if (selectedPractice) {
//   //       subtitle = `Practice: ${selectedPractice} (All Regions)`;
//   //     } else if (selectedRegion) {
//   //       subtitle = `Region: ${selectedRegion} (All Practices)`;
//   //     }

//   //     // Single consolidated result
//   //     setResults([{
//   //       type: 'selectiveTotal',
//   //       title: 'Selective Total (Cumulative)',
//   //       subtitle: subtitle,
//   //       includedCombinations: includedCombinations,
//   //       totalRows: totalRows,
//   //       data: cumulativeResults
//   //     }]);
//   //     setResultType('summary');
//   //   } catch (err) {
//   //     setError(`Error generating report: ${err.message}`);
//   //     console.error('Report generation error:', err);
//   //   } finally {
//   //     setIsGenerating(false);
//   //   }
//   // }, [data, selectedPractice, selectedRegion]);

//   const handleGenerateSelectiveTotalReport = useCallback(() => {
//     if (!data) return;
    
//     if (!selectedPractice && !selectedRegion) {
//       setError('Please select at least one filter (Practice or Region)');
//       return;
//     }

//     setIsGenerating(true);
//     setError('');
//     setResults([]);          // ← CLEAR old results immediately

//     try {
//       const { results: cumulativeResults, includedCombinations, totalRows } = 
//         calculateSelectiveTotalCumulative(data, selectedPractice, selectedRegion);
      
//       if (totalRows === 0) {
//         setError('No data found for the selected filter(s). Please check your Practice and Region selection.');
//         setResults([]);      // ← Ensure results stay cleared
//         setIsGenerating(false);
//         return;
//       }

//       // Check if cumulative results have any actual data
//       const ytdNetRev = cumulativeResults['Net Revenue']?.['YTD'] || 0;
//       const ytdGrossProfit = cumulativeResults['Gross Profit']?.['YTD'] || 0;
      
//       if (Math.abs(ytdNetRev) < 0.001 && Math.abs(ytdGrossProfit) < 0.001) {
//         setError('No meaningful data found for the selected filter(s). All values are zero.');
//         setResults([]);
//         setIsGenerating(false);
//         return;
//       }

//       let subtitle = '';
//       if (selectedPractice && selectedRegion) {
//         subtitle = `Practice: ${selectedPractice} | Region: ${selectedRegion}`;
//       } else if (selectedPractice) {
//         subtitle = `Practice: ${selectedPractice} (All Regions)`;
//       } else if (selectedRegion) {
//         subtitle = `Region: ${selectedRegion} (All Practices)`;
//       }

//       setResults([{
//         type: 'selectiveTotal',
//         title: 'Selective Total (Cumulative)',
//         subtitle: subtitle,
//         includedCombinations: includedCombinations,
//         totalRows: totalRows,
//         data: cumulativeResults
//       }]);
//       setResultType('summary');
//     } catch (err) {
//       setError(`Error generating report: ${err.message}`);
//       setResults([]);        // ← Clear on error too
//       console.error('Report generation error:', err);
//     } finally {
//       setIsGenerating(false);
//     }
//   }, [data, selectedPractice, selectedRegion]);

//   // Reset application
//   const handleReset = useCallback(() => {
//     setFileName('');
//     setData(null);
//     setPractices([]);
//     setRegions([]);
//     setSelectedMode('selective');
//     setSelectedPractice('');
//     setSelectedRegion('');
//     setResults([]);
//     setResultType('full');
//     setError('');
//   }, []);

//   return (
//     <div className="app">
//       <header className="app-header">
//         <div className="header-content">
//           <h1 className="app-title">
//             <span className="title-icon">📊</span>
//             Finance Report Tool
//           </h1>
//           <p className="app-subtitle">
//             Upload your Excel file and generate comprehensive financial reports
//           </p>
//         </div>
//       </header>

//       <main className="app-main">
//         <div className="container">
//           {/* Error Display */}
//           {error && (
//             <div className="error-banner">
//               <span className="error-icon">⚠️</span>
//               <span>{error}</span>
//               <button className="error-close" onClick={() => setError('')}>×</button>
//             </div>
//           )}

//           {/* Step 1: File Upload */}
//           <section className="section">
//             <div className="section-header">
//               <span className="step-badge">1</span>
//               <h2>Upload Excel File</h2>
//             </div>
//             <FileUpload 
//               onFileUpload={handleFileUpload} 
//               fileName={fileName}
//               isLoading={isLoading}
//             />
//           </section>

//           {/* Step 2: Mode Selection */}
//           {data && (
//             <section className="section">
//               <div className="section-header">
//                 <span className="step-badge">2</span>
//                 <h2>Choose Report Type</h2>
//               </div>
//               <ModeSelection 
//                 selectedMode={selectedMode}
//                 onModeChange={handleModeChange}
//               />
//             </section>
//           )}

//           {/* Step 3A: Selective Mode - Filter Selection (Full Report) */}
//           {data && selectedMode === 'selective' && (
//             <section className="section">
//               <div className="section-header">
//                 <span className="step-badge">3</span>
//                 <h2>Select Filters (Full Report)</h2>
//               </div>
//               <FilterSelection
//                 practices={practices}
//                 regions={regions}
//                 selectedPractice={selectedPractice}
//                 selectedRegion={selectedRegion}
//                 onPracticeChange={setSelectedPractice}
//                 onRegionChange={setSelectedRegion}
//                 onGenerateReport={handleGenerateSelectiveReport}
//               />
//             </section>
//           )}

//           {/* Step 3B: Collective Mode - Generate All (Full Report) */}
//           {data && selectedMode === 'collective' && (
//             <section className="section">
//               <div className="section-header">
//                 <span className="step-badge">3</span>
//                 <h2>Generate All Reports (Full Report)</h2>
//               </div>
//               <div className="collective-info">
//                 <div className="info-card">
//                   <div className="info-icon">📋</div>
//                   <div className="info-content">
//                     <h4>Collective Report</h4>
//                     <p>
//                       This will generate <strong>{practices.length * regions.length}</strong> full detailed reports
//                       ({practices.length} practices × {regions.length} regions)
//                     </p>
//                   </div>
//                 </div>
//                 <button 
//                   className={`generate-all-button ${isGenerating ? 'loading' : ''}`}
//                   onClick={handleGenerateCollectiveReport}
//                   disabled={isGenerating}
//                 >
//                   {isGenerating ? (
//                     <>
//                       <span className="button-spinner"></span>
//                       Generating Reports...
//                     </>
//                   ) : (
//                     <>
//                       <span className="button-icon">🚀</span>
//                       Generate All Reports
//                     </>
//                   )}
//                 </button>
//               </div>
//             </section>
//           )}

//           {/* Step 3C: Total Mode - Generate Total (Summary View) */}
//           {data && selectedMode === 'total' && (
//             <section className="section">
//               <div className="section-header">
//                 <span className="step-badge">3</span>
//                 <h2>Generate Total Report (Summary View)</h2>
//               </div>
//               <div className="total-info">
//                 <div className="info-card info-card-total">
//                   <div className="info-icon">📊</div>
//                   <div className="info-content">
//                     <h4>Total Report</h4>
//                     <p>
//                       Calculate the overall net total of <strong>ALL</strong> data 
//                       across all practices and regions in a summary view.
//                     </p>
//                   </div>
//                 </div>
//                 <button 
//                   className={`generate-total-button ${isGenerating ? 'loading' : ''}`}
//                   onClick={handleGenerateTotalReport}
//                   disabled={isGenerating}
//                 >
//                   {isGenerating ? (
//                     <>
//                       <span className="button-spinner"></span>
//                       Generating...
//                     </>
//                   ) : (
//                     <>
//                       <span className="button-icon">📊</span>
//                       Generate Total Report
//                     </>
//                   )}
//                 </button>
//               </div>
//             </section>
//           )}

//           {/* Step 3D: Selective Total Mode - Filter Selection (Cumulative Summary View) */}
//           {data && selectedMode === 'selectiveTotal' && (
//             <section className="section">
//               <div className="section-header">
//                 <span className="step-badge">3</span>
//                 <h2>Select Filters (Cumulative Summary View)</h2>
//               </div>
//               <FilterSelection
//                 practices={practices}
//                 regions={regions}
//                 selectedPractice={selectedPractice}
//                 selectedRegion={selectedRegion}
//                 onPracticeChange={setSelectedPractice}
//                 onRegionChange={setSelectedRegion}
//                 onGenerateReport={handleGenerateSelectiveTotalReport}
//               />
//             </section>
//           )}

//           {/* Results Display */}
//           {results.length > 0 && (
//             <section className="section results-section">
//               <div className="section-header">
//                 <span className="step-badge">✓</span>
//                 <h2>Generated Reports</h2>
//                 <span className="results-count">{results.length} report(s)</span>
//                 <span className={`results-type-badge ${resultType}`}>
//                   {resultType === 'full' ? '📄 Full Report' : '📊 Summary View'}
//                 </span>
//               </div>
              
//               {resultType === 'full' ? (
//                 // Full Detailed Reports (Selective & Collective)
//                 results.map((result, index) => (
//                   <ResultsTable
//                     key={`${result.practice}-${result.region}`}
//                     results={result.data}
//                     practice={result.practice}
//                     region={result.region}
//                     comboNumber={results.length > 1 ? index + 1 : null}
//                     totalCombos={results.length > 1 ? results.length : null}
//                   />
//                 ))
//               ) : (
//                 // Summary Reports (Total & Selective Total)
//                 results.map((result, index) => (
//                   // <SummaryTable
//                   //   key={result.type === 'total' ? 'total' : 'selectiveTotal'}
//                   //   results={result.data}
//                   //   title={result.title}
//                   //   subtitle={result.subtitle}
//                   //   includedCombinations={result.includedCombinations}
//                   //   totalRows={result.totalRows}
//                   //   comboNumber={results.length > 1 ? index + 1 : null}
//                   //   totalCombos={results.length > 1 ? results.length : null}
//                   // />
//                   <SummaryTable
//                     key={result.type === 'total' ? 'total' : 'selectiveTotal'}
//                     results={result.data}
//                     title={result.title}
//                     subtitle={result.subtitle}
//                     type={result.type}                    // ← ADD THIS LINE
//                     includedCombinations={result.includedCombinations}
//                     totalRows={result.totalRows}
//                     comboNumber={results.length > 1 ? index + 1 : null}
//                     totalCombos={results.length > 1 ? results.length : null}
//                   />
//                 ))
//               )}
//             </section>
//           )}

//           {/* Reset Button */}
//           {data && (
//             <div className="reset-container">
//               <button className="reset-button" onClick={handleReset}>
//                 <span>🔄</span> Start Over
//               </button>
//             </div>
//           )}
//         </div>
//       </main>

//       <footer className="app-footer">
//         <p>Finance Report Tool v1.0 • Built with React</p>
//       </footer>
//     </div>
//   );
// }

// export default App;
import React, { useState, useCallback } from 'react';
import * as XLSX from 'xlsx';
import FileUpload from './components/FileUpload';
import ModeSelection from './components/ModeSelection';
import FilterSelection from './components/FilterSelection';
import ResultsTable from './components/ResultsTable';
import SummaryTable from './components/SummaryTable';
import { 
  parseExcelData, 
  getUniqueValues, 
  calculateAllMonths,
  getAllCombinations,
  getFilteredCombinations,
  calculateTotalAllData,
  calculateSelectiveTotalCumulative
} from './utils/calculations';
import './App.css';

function App() {
  const [fileName, setFileName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(null);
  const [practices, setPractices] = useState([]);
  const [regions, setRegions] = useState([]);
  const [selectedMode, setSelectedMode] = useState('selective');
  const [selectedPractice, setSelectedPractice] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [results, setResults] = useState([]);
  const [resultType, setResultType] = useState('full');
  const [error, setError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleFileUpload = useCallback(async (file) => {
    if (!file) return;

    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel'
    ];
    
    if (!validTypes.includes(file.type) && !file.name.match(/\.(xlsx|xls)$/i)) {
      setError('Please upload a valid Excel file (.xlsx or .xls)');
      return;
    }

    setIsLoading(true);
    setError('');
    setResults([]);
    setSelectedPractice('');
    setSelectedRegion('');

    try {
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      
      const parsedData = parseExcelData(workbook);
      
      console.log('Parsed data length:', parsedData.length);
      
      const { practices: extractedPractices, regions: extractedRegions } = getUniqueValues(parsedData);
      
      console.log('Extracted practices:', extractedPractices.length);
      console.log('Extracted regions:', extractedRegions.length);
      
      if (extractedPractices.length === 0 || extractedRegions.length === 0) {
        throw new Error('Could not find valid Practice or Region data in the Excel file.');
      }

      setData(parsedData);
      setPractices(extractedPractices);
      setRegions(extractedRegions);
      setFileName(file.name);
    } catch (err) {
      setError(`Error processing file: ${err.message}`);
      console.error('File processing error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleModeChange = useCallback((mode) => {
    setSelectedMode(mode);
    setResults([]);
    setSelectedPractice('');
    setSelectedRegion('');
    setError('');
  }, []);

  /**
   * UPDATED: Selective Report
   * - Both selected → single specific table
   * - Only Practice → ONE cumulative table across all regions
   * - Only Region → ONE cumulative table across all practices
   */
  const handleGenerateSelectiveReport = useCallback(() => {
    if (!data) return;
    
    if (!selectedPractice && !selectedRegion) {
      setError('Please select at least one filter (Practice or Region)');
      return;
    }

    setIsGenerating(true);
    setError('');
    setResults([]);

    try {
      if (selectedPractice && selectedRegion) {
        // ━━━ CASE 1: Both Practice AND Region selected ━━━
        // Show data for that specific combination only
        const monthData = calculateAllMonths(data, selectedPractice, selectedRegion);
        
        // Check if any real data exists
        const hasData = Object.keys(monthData).some(key => {
          if (key.includes('%')) return false;
          const ytd = monthData[key]?.['YTD'] || 0;
          return Math.abs(ytd) > 0.001;
        });

        if (!hasData) {
          setError('No data found for the selected filter(s). Please check your Practice and Region selection.');
          setResults([]);
          setIsGenerating(false);
          return;
        }

        setResults([{
          practice: selectedPractice,
          region: selectedRegion,
          data: monthData
        }]);
        setResultType('full');

      } else {
        // ━━━ CASE 2 & 3: Only one filter selected → Cumulative ━━━
        // Sum all matching data into ONE table
        const { results: cumulativeResults, includedCombinations, totalRows } = 
          calculateSelectiveTotalCumulative(data, selectedPractice, selectedRegion);
        
        if (totalRows === 0) {
          setError('No data found for the selected filter(s). Please check your selection.');
          setResults([]);
          setIsGenerating(false);
          return;
        }

        // Check if cumulative has any real data
        const hasData = Object.keys(cumulativeResults).some(key => {
          if (key.includes('%')) return false;
          const ytd = cumulativeResults[key]?.['YTD'] || 0;
          return Math.abs(ytd) > 0.001;
        });

        if (!hasData) {
          setError('No meaningful data found for the selected filter(s). All values are zero.');
          setResults([]);
          setIsGenerating(false);
          return;
        }

        // Build display labels
        const displayPractice = selectedPractice || 'All Practices (Cumulative)';
        const displayRegion = selectedRegion || 'All Regions (Cumulative)';

        setResults([{
          practice: displayPractice,
          region: displayRegion,
          data: cumulativeResults,
          isCumulative: true,
          includedCombinations: includedCombinations,
          totalRows: totalRows
        }]);
        setResultType('full');
      }
    } catch (err) {
      setError(`Error generating report: ${err.message}`);
      setResults([]);
      console.error('Report generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  }, [data, selectedPractice, selectedRegion]);

  const handleGenerateCollectiveReport = useCallback(() => {
    if (!data || practices.length === 0 || regions.length === 0) return;

    setIsGenerating(true);
    setError('');
    setResults([]);

    try {
      const combinations = getAllCombinations(practices, regions);
      const allResults = combinations.map(({ practice, region }) => ({
        practice,
        region,
        data: calculateAllMonths(data, practice, region)
      }));
      setResults(allResults);
      setResultType('full');
    } catch (err) {
      setError(`Error generating reports: ${err.message}`);
      setResults([]);
      console.error('Collective report generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  }, [data, practices, regions]);

  const handleGenerateTotalReport = useCallback(() => {
    if (!data) return;

    setIsGenerating(true);
    setError('');
    setResults([]);

    try {
      const totalResults = calculateTotalAllData(data);
      setResults([{
        type: 'total',
        title: 'Overall Total',
        subtitle: 'All Practices & All Regions',
        data: totalResults
      }]);
      setResultType('summary');
    } catch (err) {
      setError(`Error generating report: ${err.message}`);
      setResults([]);
      console.error('Report generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  }, [data]);

  const handleGenerateSelectiveTotalReport = useCallback(() => {
    if (!data) return;
    
    if (!selectedPractice && !selectedRegion) {
      setError('Please select at least one filter (Practice or Region)');
      return;
    }

    setIsGenerating(true);
    setError('');
    setResults([]);

    try {
      const { results: cumulativeResults, includedCombinations, totalRows } = 
        calculateSelectiveTotalCumulative(data, selectedPractice, selectedRegion);
      
      if (totalRows === 0) {
        setError('No data found for the selected filter(s). Please check your selection.');
        setResults([]);
        setIsGenerating(false);
        return;
      }

      const hasData = Object.keys(cumulativeResults).some(key => {
        if (key.includes('%')) return false;
        const ytd = cumulativeResults[key]?.['YTD'] || 0;
        return Math.abs(ytd) > 0.001;
      });

      if (!hasData) {
        setError('No meaningful data found for the selected filter(s). All values are zero.');
        setResults([]);
        setIsGenerating(false);
        return;
      }

      let subtitle = '';
      if (selectedPractice && selectedRegion) {
        subtitle = `Practice: ${selectedPractice} | Region: ${selectedRegion}`;
      } else if (selectedPractice) {
        subtitle = `Practice: ${selectedPractice} (All Regions)`;
      } else if (selectedRegion) {
        subtitle = `Region: ${selectedRegion} (All Practices)`;
      }

      setResults([{
        type: 'selectiveTotal',
        title: 'Selective Total (Cumulative)',
        subtitle: subtitle,
        includedCombinations: includedCombinations,
        totalRows: totalRows,
        data: cumulativeResults
      }]);
      setResultType('summary');
    } catch (err) {
      setError(`Error generating report: ${err.message}`);
      setResults([]);
      console.error('Report generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  }, [data, selectedPractice, selectedRegion]);

  const handleReset = useCallback(() => {
    setFileName('');
    setData(null);
    setPractices([]);
    setRegions([]);
    setSelectedMode('selective');
    setSelectedPractice('');
    setSelectedRegion('');
    setResults([]);
    setResultType('full');
    setError('');
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">📊</span>
            Finance Report Tool
          </h1>
          <p className="app-subtitle">
            Upload your Excel file and generate comprehensive financial reports
          </p>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {error && (
            <div className="error-banner">
              <span className="error-icon">⚠️</span>
              <span>{error}</span>
              <button className="error-close" onClick={() => setError('')}>×</button>
            </div>
          )}

          <section className="section">
            <div className="section-header">
              <span className="step-badge">1</span>
              <h2>Upload Excel File</h2>
            </div>
            <FileUpload 
              onFileUpload={handleFileUpload} 
              fileName={fileName}
              isLoading={isLoading}
            />
          </section>

          {data && (
            <section className="section">
              <div className="section-header">
                <span className="step-badge">2</span>
                <h2>Choose Report Type</h2>
              </div>
              <ModeSelection 
                selectedMode={selectedMode}
                onModeChange={handleModeChange}
              />
            </section>
          )}

          {data && selectedMode === 'selective' && (
            <section className="section">
              <div className="section-header">
                <span className="step-badge">3</span>
                <h2>Select Filters (Full Report)</h2>
              </div>
              <FilterSelection
                practices={practices}
                regions={regions}
                selectedPractice={selectedPractice}
                selectedRegion={selectedRegion}
                onPracticeChange={setSelectedPractice}
                onRegionChange={setSelectedRegion}
                onGenerateReport={handleGenerateSelectiveReport}
              />
            </section>
          )}

          {data && selectedMode === 'collective' && (
            <section className="section">
              <div className="section-header">
                <span className="step-badge">3</span>
                <h2>Generate All Reports (Full Report)</h2>
              </div>
              <div className="collective-info">
                <div className="info-card">
                  <div className="info-icon">📋</div>
                  <div className="info-content">
                    <h4>Collective Report</h4>
                    <p>
                      This will generate <strong>{practices.length * regions.length}</strong> full detailed reports
                      ({practices.length} practices × {regions.length} regions)
                    </p>
                  </div>
                </div>
                <button 
                  className={`generate-all-button ${isGenerating ? 'loading' : ''}`}
                  onClick={handleGenerateCollectiveReport}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <span className="button-spinner"></span>
                      Generating Reports...
                    </>
                  ) : (
                    <>
                      <span className="button-icon">🚀</span>
                      Generate All Reports
                    </>
                  )}
                </button>
              </div>
            </section>
          )}

          {data && selectedMode === 'total' && (
            <section className="section">
              <div className="section-header">
                <span className="step-badge">3</span>
                <h2>Generate Total Report (Summary View)</h2>
              </div>
              <div className="total-info">
                <div className="info-card info-card-total">
                  <div className="info-icon">📊</div>
                  <div className="info-content">
                    <h4>Total Report</h4>
                    <p>
                      Calculate the overall net total of <strong>ALL</strong> data 
                      across all practices and regions in a summary view.
                    </p>
                  </div>
                </div>
                <button 
                  className={`generate-total-button ${isGenerating ? 'loading' : ''}`}
                  onClick={handleGenerateTotalReport}
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <span className="button-spinner"></span>
                      Generating...
                    </>
                  ) : (
                    <>
                      <span className="button-icon">📊</span>
                      Generate Total Report
                    </>
                  )}
                </button>
              </div>
            </section>
          )}

          {data && selectedMode === 'selectiveTotal' && (
            <section className="section">
              <div className="section-header">
                <span className="step-badge">3</span>
                <h2>Select Filters (Cumulative Summary View)</h2>
              </div>
              <FilterSelection
                practices={practices}
                regions={regions}
                selectedPractice={selectedPractice}
                selectedRegion={selectedRegion}
                onPracticeChange={setSelectedPractice}
                onRegionChange={setSelectedRegion}
                onGenerateReport={handleGenerateSelectiveTotalReport}
              />
            </section>
          )}

          {results.length > 0 && (
            <section className="section results-section">
              <div className="section-header">
                <span className="step-badge">✓</span>
                <h2>Generated Reports</h2>
                <span className="results-count">{results.length} report(s)</span>
                <span className={`results-type-badge ${resultType}`}>
                  {resultType === 'full' ? '📄 Full Report' : '📊 Summary View'}
                </span>
              </div>
              
              {resultType === 'full' ? (
                results.map((result, index) => (
                  <ResultsTable
                    key={`${result.practice}-${result.region}-${index}`}
                    results={result.data}
                    practice={result.practice}
                    region={result.region}
                    isCumulative={result.isCumulative || false}
                    includedCombinations={result.includedCombinations}
                    totalRows={result.totalRows}
                    comboNumber={results.length > 1 ? index + 1 : null}
                    totalCombos={results.length > 1 ? results.length : null}
                  />
                ))
              ) : (
                results.map((result, index) => (
                  <SummaryTable
                    key={result.type === 'total' ? 'total' : 'selectiveTotal'}
                    results={result.data}
                    title={result.title}
                    subtitle={result.subtitle}
                    type={result.type}
                    includedCombinations={result.includedCombinations}
                    totalRows={result.totalRows}
                    comboNumber={results.length > 1 ? index + 1 : null}
                    totalCombos={results.length > 1 ? results.length : null}
                  />
                ))
              )}
            </section>
          )}

          {data && (
            <div className="reset-container">
              <button className="reset-button" onClick={handleReset}>
                <span>🔄</span> Start Over
              </button>
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>Finance Report Tool v1.0 • Built with React</p>
      </footer>
    </div>
  );
}

export default App;