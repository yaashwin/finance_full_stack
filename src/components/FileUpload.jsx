import React, { useRef } from 'react';
import './FileUpload.css';

const FileUpload = ({ onFileUpload, fileName, isLoading }) => {
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      onFileUpload(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const file = event.dataTransfer.files[0];
    if (file) {
      onFileUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="file-upload-container">
      <div
        className={`file-upload-zone ${fileName ? 'has-file' : ''} ${isLoading ? 'loading' : ''}`}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".xlsx,.xls"
          style={{ display: 'none' }}
        />
        
        {isLoading ? (
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p>Processing file...</p>
          </div>
        ) : fileName ? (
          <div className="file-info">
            <div className="file-icon">📊</div>
            <p className="file-name">{fileName}</p>
            <p className="file-hint">Click or drop to replace</p>
          </div>
        ) : (
          <div className="upload-prompt">
            <div className="upload-icon">📁</div>
            <p className="upload-text">Drag & drop your Excel file here</p>
            <p className="upload-hint">or click to browse</p>
            <span className="file-types">Supports: .xlsx, .xls</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;