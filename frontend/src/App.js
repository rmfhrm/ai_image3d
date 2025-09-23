import React, { useState } from 'react';
import styled from 'styled-components';
import FileUpload from './components/FileUpload';
import ThreeDViewer from './components/ThreeDViewer';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Header = styled.h1`
  color: white;
  text-align: center;
  margin-bottom: 30px;
`;

const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Panel = styled.div`
  background: white;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
`;

function App() {
  const [modelData, setModelData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileSelect = async (file) => {
    setLoading(true);
    
    try {
      // 파일 업로드
      const formData = new FormData();
      formData.append('file', file);

      const uploadResponse = await fetch('http://localhost:3001/api/upload', {
        method: 'POST',
        body: formData,
      });

      const uploadData = await uploadResponse.json();

      // 3D 변환
      const convertResponse = await fetch('http://localhost:3001/api/convert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: uploadData.filename,
          category: '거실'
        }),
      });

      const convertData = await convertResponse.json();
      setModelData(convertData.result);
      
    } catch (error) {
      console.error('Error:', error);
      alert('오류가 발생했습니다: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppContainer>
      <Container>
        <Header>🏠 2D to 3D Converter</Header>
        <Content>
          <Panel>
            <h3>파일 업로드</h3>
            <FileUpload onFileSelect={handleFileSelect} loading={loading} />
          </Panel>
          <Panel>
            <h3>3D 뷰어</h3>
            <ThreeDViewer modelData={modelData} />
          </Panel>
        </Content>
      </Container>
    </AppContainer>
  );
}

export default App;
