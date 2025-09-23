// =============================================================================
// Archisketch 2D to 3D Converter - Node.js Express Server
// =============================================================================

const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// Express 앱 초기화
const app = express();
const PORT = process.env.PORT || 5000;

// 미들웨어 설정
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 정적 파일 서빙
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 업로드 폴더 생성
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer 설정
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|bmp|svg|pdf|dwg|dxf/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb(new Error('지원되지 않는 파일 형식입니다.'));
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 16 * 1024 * 1024 // 16MB 제한
    },
    fileFilter: fileFilter
});

// 카테고리 데이터
const categories = [
    { id: 1, name: '거실', icon: 'couch', description: '소파, 커피 테이블, TV 스탠드' },
    { id: 2, name: '침실', icon: 'bed', description: '침대, 드레서, 나이트스탠드' },
    { id: 3, name: '주방', icon: 'utensils', description: '키친 아일랜드, 냉장고, 스토브' },
    { id: 4, name: '화장실', icon: 'bath', description: '욕조, 세면대, 변기' },
    { id: 5, name: '사무실', icon: 'desktop', description: '책상, 사무용 의자, 책장' }
];

// API 라우트들

// 테스트 엔드포인트
app.get('/api/test', (req, res) => {
    res.json({ message: 'Backend is working!', timestamp: new Date().toISOString() });
});

// 카테고리 목록 조회
app.get('/api/categories', (req, res) => {
    res.json({ success: true, categories: categories });
});

// 파일 업로드
app.post('/api/upload', upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: '파일이 업로드되지 않았습니다.' });
        }

        // 도면 분석 시뮬레이션
        const analysis = {
            total_rooms: Math.floor(Math.random() * 5) + 1,
            image_size: [800, 600],
            rooms: [
                { type: '거실', area: 2500 },
                { type: '침실', area: 1500 },
                { type: '주방', area: 1200 }
            ]
        };

        res.json({
            success: true,
            message: '파일 업로드 성공',
            filename: req.file.filename,
            analysis: analysis
        });
    } catch (error) {
        console.error('업로드 오류:', error);
        res.status(500).json({ success: false, message: '파일 업로드 중 오류가 발생했습니다.' });
    }
});

// 3D 변환
app.post('/api/convert', (req, res) => {
    try {
        const { filename, analysis, category } = req.body;

        if (!filename) {
            return res.status(400).json({ success: false, message: '파일명이 필요합니다.' });
        }

        // 3D 모델 데이터 생성
        const modelData = {
            dimensions: {
                scale: 0.1,
                width: 100,
                height: 100,
                depth: 50
            },
            walls: [
                { start: [0, 0], end: [100, 0] },
                { start: [100, 0], end: [100, 100] },
                { start: [100, 100], end: [0, 100] },
                { start: [0, 100], end: [0, 0] }
            ],
            rooms: [
                {
                    bounds: [10, 10, 40, 30],
                    type: category || '거실',
                    furniture: [
                        { type: '소파', position: [20, 0, 15], size: [8, 2, 3] },
                        { type: '커피 테이블', position: [25, 0, 20], size: [4, 1, 2] }
                    ]
                }
            ]
        };

        res.json({
            success: true,
            message: '3D 모델 변환 성공',
            result: modelData
        });
    } catch (error) {
        console.error('변환 오류:', error);
        res.status(500).json({ success: false, message: '3D 변환 중 오류가 발생했습니다.' });
    }
});

// 서버 시작
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📁 Upload directory: ${uploadDir}`);
    console.log(`🌐 API available at: http://localhost:${PORT}/api`);
});

module.exports = app;
