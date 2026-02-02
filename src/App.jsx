import React, { useState, useCallback } from 'react';
import * as XLSX from 'xlsx';
import FileUpload from './components/FileUpload';
import ModeSelection from './components/ModeSelection';
import FilterSelection from './components/FilterSelection';
import ResultsTable from './components/ResultsTable';
import { 
  parseExcelData, 
  getUniqueValues, 
  calculateAllMonths,
  getAllCombinations 
} from './utils/calculations';
import './App.css';

function App() {
  // State management
  const [fileName, setFileName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(null);
  const [practices, setPractices] = useState([]);
  const [regions, setRegions] = useState([]);
  const [selectedMode, setSelectedMode] = useState('selective');
  const [selectedPractice, setSelectedPractice] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [results, setResults] = useState([]);
  const [error, setError] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Handle file upload
  const handleFileUpload = useCallback(async (file) => {
    if (!file) return;

    // Validate file type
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
      const { practices: extractedPractices, regions: extractedRegions } = getUniqueValues(parsedData);
      
      if (extractedPractices.length === 0 || extractedRegions.length === 0) {
        throw new Error('Could not find Practice or Region data in the Excel file');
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

  // Handle mode change
  const handleModeChange = useCallback((mode) => {
    setSelectedMode(mode);
    setResults([]);
  }, []);

  // Generate report for selective mode
  const handleGenerateReport = useCallback(() => {
    if (!data || !selectedPractice || !selectedRegion) return;

    setIsGenerating(true);
    setError('');

    try {
      const calculatedResults = calculateAllMonths(data, selectedPractice, selectedRegion);
      setResults([{
        practice: selectedPractice,
        region: selectedRegion,
        data: calculatedResults
      }]);
    } catch (err) {
      setError(`Error generating report: ${err.message}`);
      console.error('Report generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  }, [data, selectedPractice, selectedRegion]);

  // Generate report for collective mode
  const handleGenerateCollectiveReport = useCallback(() => {
    if (!data || practices.length === 0 || regions.length === 0) return;

    setIsGenerating(true);
    setError('');

    try {
      const combinations = getAllCombinations(practices, regions);
      const allResults = combinations.map(({ practice, region }) => ({
        practice,
        region,
        data: calculateAllMonths(data, practice, region)
      }));
      setResults(allResults);
    } catch (err) {
      setError(`Error generating reports: ${err.message}`);
      console.error('Collective report generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  }, [data, practices, regions]);

  // Reset application
  const handleReset = useCallback(() => {
    setFileName('');
    setData(null);
    setPractices([]);
    setRegions([]);
    setSelectedMode('selective');
    setSelectedPractice('');
    setSelectedRegion('');
    setResults([]);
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
          {/* Error Display */}
          {error && (
            <div className="error-banner">
              <span className="error-icon">⚠️</span>
              <span>{error}</span>
              <button className="error-close" onClick={() => setError('')}>×</button>
            </div>
          )}

          {/* Step 1: File Upload */}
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

          {/* Step 2: Mode Selection (only show after file upload) */}
          {data && (
            <section className="section">
              <div className="section-header">
                <span className="step-badge">2</span>
                <h2>Choose Report Mode</h2>
              </div>
              <ModeSelection 
                selectedMode={selectedMode}
                onModeChange={handleModeChange}
              />
            </section>
          )}

          {/* Step 3: Filter Selection (only for selective mode) */}
          {data && selectedMode === 'selective' && (
            <section className="section">
              <div className="section-header">
                <span className="step-badge">3</span>
                <h2>Select Filters</h2>
              </div>
              <FilterSelection
                practices={practices}
                regions={regions}
                selectedPractice={selectedPractice}
                selectedRegion={selectedRegion}
                onPracticeChange={setSelectedPractice}
                onRegionChange={setSelectedRegion}
                onGenerateReport={handleGenerateReport}
              />
            </section>
          )}

          {/* Collective Mode Generate Button */}
          {data && selectedMode === 'collective' && (
            <section className="section">
              <div className="section-header">
                <span className="step-badge">3</span>
                <h2>Generate All Reports</h2>
              </div>
              <div className="collective-info">
                <div className="info-card">
                  <div className="info-icon">📋</div>
                  <div className="info-content">
                    <h4>Report Summary</h4>
                    <p>
                      This will generate <strong>{practices.length * regions.length}</strong> reports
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

          {/* Results Display */}
          {results.length > 0 && (
            <section className="section results-section">
              <div className="section-header">
                <span className="step-badge">✓</span>
                <h2>Generated Reports</h2>
                <span className="results-count">{results.length} report(s)</span>
              </div>
              
              {results.map((result, index) => (
                <ResultsTable
                  key={`${result.practice}-${result.region}`}
                  results={result.data}
                  practice={result.practice}
                  region={result.region}
                  comboNumber={results.length > 1 ? index + 1 : null}
                  totalCombos={results.length > 1 ? results.length : null}
                />
              ))}
            </section>
          )}

          {/* Reset Button */}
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