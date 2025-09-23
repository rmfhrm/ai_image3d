import React, { useRef } from 'react';
import styled from 'styled-components';

const UploadArea = styled.div`
  border: 2px dashed #ccc;
  border-radius: 10px;
  padding: 40px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #667eea;
    background-color: #f8f9ff;
  }
`;

const FileInput = styled.input`
  display: none;
`;

const UploadButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 15px;
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;



function FileUpload({ onFileSelect, loading }) {
  const fileInputRef = useRef(null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file && onFileSelect) {
      onFileSelect(file);
    }
  };

  return (
    <div>
      <UploadArea onClick={handleClick}>
        <div style={{ fontSize: '48px', marginBottom: '15px' }}>📁</div>
        <div>파일을 선택하거나 여기를 클릭하세요</div>
        <div style={{ fontSize: '12px', color: '#666', marginTop: '10px' }}>
          지원 형식: PNG, JPG, PDF
        </div>
        <FileInput
          ref={fileInputRef}
          type="file"
          accept=".png,.jpg,.jpeg,.pdf"
          onChange={handleFileChange}
        />
        <UploadButton disabled={loading}>
          {loading ? '업로드 중...' : '파일 선택'}
        </UploadButton>
      </UploadArea>
    </div>
  );
}

export default FileUpload;
