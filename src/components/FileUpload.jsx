// import React, { useRef } from 'react';
// import './FileUpload.css';

// const FileUpload = ({ onFileUpload, fileName, isLoading }) => {
//   const fileInputRef = useRef(null);

//   const handleFileChange = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       onFileUpload(file);
//     }
//   };

//   const handleDragOver = (event) => {
//     event.preventDefault();
//     event.stopPropagation();
//   };

//   const handleDrop = (event) => {
//     event.preventDefault();
//     event.stopPropagation();
//     const file = event.dataTransfer.files[0];
//     if (file) {
//       onFileUpload(file);
//     }
//   };

//   const handleClick = () => {
//     fileInputRef.current.click();
//   };

//   return (
//     <div className="file-upload-container">
//       <div
//         className={`file-upload-zone ${fileName ? 'has-file' : ''} ${isLoading ? 'loading' : ''}`}
//         onDragOver={handleDragOver}
//         onDrop={handleDrop}
//         onClick={handleClick}
//       >
//         <input
//           type="file"
//           ref={fileInputRef}
//           onChange={handleFileChange}
//           accept=".xlsx,.xls"
//           style={{ display: 'none' }}
//         />
        
//         {isLoading ? (
//           <div className="loading-spinner">
//             <div className="spinner"></div>
//             <p>Processing file...</p>
//           </div>
//         ) : fileName ? (
//           <div className="file-info">
//             <div className="file-icon">📊</div>
//             <p className="file-name">{fileName}</p>
//             <p className="file-hint">Click or drop to replace</p>
//           </div>
//         ) : (
//           <div className="upload-prompt">
//             <div className="upload-icon">📁</div>
//             <p className="upload-text">Drag & drop your Excel file here</p>
//             <p className="upload-hint">or click to browse</p>
//             <span className="file-types">Supports: .xlsx, .xls</span>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default FileUpload;
import React, { useRef, useState } from 'react';
import './FileUpload.css';

const FileUpload = ({ onFileUpload, fileName, isLoading }) => {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files && event.target.files[0];
    if (file) {
      onFileUpload(file);
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      onFileUpload(file);
    }
  };

  const handleClick = () => {
    if (!isLoading && fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="file-upload-container">
      <div
        className={`file-upload-zone 
          ${fileName ? 'has-file' : ''} 
          ${isLoading ? 'loading' : ''} 
          ${isDragging ? 'dragging' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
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
            <div className="spinner-ring">
              <div></div>
              <div></div>
              <div></div>
              <div></div>
            </div>
            <p className="loading-text">Processing your file...</p>
            <span className="loading-subtext">This may take a moment</span>
          </div>
        ) : fileName ? (
          <div className="file-info">
            <div className="file-icon-wrapper">
              <svg
                className="file-icon"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 2V8H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 13H16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 17H16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="success-badge">✓</div>
            </div>
            <p className="file-name">{fileName}</p>
            <p className="file-hint">Click or drop a new file to replace</p>
          </div>
        ) : (
          <div className="upload-prompt">
            <div className="upload-icon-wrapper">
              <svg
                className="upload-icon"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 8L12 3L7 8"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 3V15"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <p className="upload-text">Drag & drop your Excel file here</p>
            <p className="upload-hint">or click to browse from your computer</p>
            <div className="file-types-wrapper">
              <span className="file-types">
                <span className="file-type-icon">📊</span>
                Supports .xlsx, .xls files
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
