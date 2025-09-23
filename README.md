# 🏠 2D to 3D Converter

간단한 2D 도면을 3D 모델로 변환하는 웹 애플리케이션입니다.

## 🚀 실행 방법

### 1. 백엔드 서버 실행
```bash
cd backend
npm start
```

### 2. 프론트엔드 실행
```bash
cd frontend  
npm start
```

### 3. 브라우저에서 접속
- 프론트엔드: http://localhost:3000
- 백엔드 API: http://localhost:3001

## 📁 프로젝트 구조
```
├── backend/          # Node.js Express 서버
│   ├── server.js     # 메인 서버 파일
│   └── package.json  # 백엔드 의존성
├── frontend/         # React 프론트엔드
│   ├── src/
│   │   ├── App.js    # 메인 앱 컴포넌트
│   │   └── components/
│   │       ├── FileUpload.js    # 파일 업로드
│   │       └── ThreeDViewer.js  # 3D 뷰어
│   └── package.json  # 프론트엔드 의존성
└── README.md         # 이 파일
```

## ✨ 기능
- 📁 파일 업로드 (PNG, JPG, PDF)
- 🏠 간단한 3D 모델 생성
- 🎮 기본적인 3D 뷰어

## 🛠️ 기술 스택
- **백엔드**: Node.js, Express
- **프론트엔드**: React, Three.js
- **스타일링**: Styled Components 