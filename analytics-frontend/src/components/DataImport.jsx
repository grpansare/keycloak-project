import React, { useState } from 'react';
import keycloak from '../keycloak';
import './DataImport.css';

function DataImport() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage('');
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select a file first');
      return;
    }

    setUploading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8082/api/import/users', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${keycloak.token}`
        },
        body: formData
      });

      if (response.ok) {
        const result = await response.text();
        setMessage(`✅ ${result}`);
        setFile(null);
      } else {
        const error = await response.text();
        setMessage(`❌ Error: ${error}`);
      }
    } catch (error) {
      setMessage(`❌ Network error: ${error.message}`);
    } finally {
      setUploading(false);
    }
  };
  const handleDownloadPdf = async () => {
    try {
      const response = await fetch('http://localhost:8082/api/import/users/export/pdf', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${keycloak.token}`
        }
      });

      if (response.ok) {
        // Create a blob from the response
        const blob = await response.blob();
        // Create a temporary URL for the blob
        const url = window.URL.createObjectURL(blob);
        // Create a link and trigger the download
        const a = document.createElement('a');
        a.href = url;
        // Try to get filename from header or use default
        const contentDisposition = response.headers.get('Content-Disposition');
        let filename = `users_${new Date().toISOString().split('T')[0]}.pdf`;
        if (contentDisposition && contentDisposition.includes('filename=')) {
          filename = contentDisposition.split('filename=')[1].replace(/"/g, '');
        }
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        // Cleanup
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        setMessage('❌ Failed to download PDF. Please try again.');
      }
    } catch (error) {
      setMessage(`❌ Network error: ${error.message}`);
    }
  };


  

  return (
    <div className="data-import-card">
      <h3>📤 Import User Data</h3>
      <p className="description">Upload an Excel file (.xlsx) containing user records</p>
      
      <div className="upload-section">
        <input 
          type="file" 
          accept=".xlsx,.xls" 
          onChange={handleFileChange}
          disabled={uploading}
          id="file-input"
        />
        <label htmlFor="file-input" className="file-label">
          {file ? file.name : 'Choose Excel File'}
        </label>
        
        <button 
          onClick={handleUpload} 
          disabled={!file || uploading}
          className="upload-btn"
        >
          {uploading ? 'Uploading...' : 'Upload'}
        </button>



        <div className="action-buttons">

  
  <button 
    onClick={handleDownloadPdf}
    className="download-pdf-btn"
  >
    📄 Download PDF
  </button>
</div>
      </div>

      {message && (
        <div className={`message ${message.includes('✅') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default DataImport;
