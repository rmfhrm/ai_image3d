// =============================================================================
// ThreeDViewer Component - 3D 모델 뷰어 컴포넌트
// =============================================================================
// 이 컴포넌트는 순수 Three.js를 사용하여 3D 모델을 렌더링합니다.

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import styled from 'styled-components';

const ViewerContainer = styled.div`
  width: 100%;
  height: 400px;
  background: #f0f0f0;
  border-radius: 8px;
  position: relative;
`;

const EmptyState = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #666;
`;

function ThreeDViewer({ modelData }) {
  const mountRef = useRef(null);
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const cameraRef = useRef(null);
  const animationId = useRef(null);

  useEffect(() => {
    const mountElement = mountRef.current;
    if (!mountElement) return;

    // 기본 씬 설정
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf0f0f0);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(75, 400 / 400, 0.1, 1000);
    camera.position.set(10, 10, 10);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(400, 400);
    mountElement.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 조명
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 10, 5);
    scene.add(directionalLight);

    // 그리드
    const gridHelper = new THREE.GridHelper(20, 20);
    scene.add(gridHelper);

    // 애니메이션 루프
    const animate = () => {
      animationId.current = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      if (animationId.current) {
        cancelAnimationFrame(animationId.current);
      }
      if (mountElement && renderer.domElement) {
        mountElement.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    if (!modelData || !sceneRef.current) return;

    const scene = sceneRef.current;

    // 기존 모델 제거
    const objectsToRemove = [];
    scene.traverse((child) => {
      if (child.userData.isModel) {
        objectsToRemove.push(child);
      }
    });
    objectsToRemove.forEach((obj) => scene.remove(obj));

    // 간단한 박스 모델 생성
    const geometry = new THREE.BoxGeometry(5, 3, 5);
    const material = new THREE.MeshLambertMaterial({ color: 0x00ff00 });
    const cube = new THREE.Mesh(geometry, material);
    cube.position.y = 1.5;
    cube.userData.isModel = true;
    scene.add(cube);

    // 바닥
    const floorGeometry = new THREE.PlaneGeometry(10, 10);
    const floorMaterial = new THREE.MeshLambertMaterial({ color: 0xcccccc });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.userData.isModel = true;
    scene.add(floor);

  }, [modelData]);

  return (
    <ViewerContainer>
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />
      {!modelData && (
        <EmptyState>
          <div style={{ fontSize: '48px', marginBottom: '15px' }}>🏠</div>
          <div>파일을 업로드하면 3D 모델이 표시됩니다</div>
        </EmptyState>
      )}
    </ViewerContainer>
  );
}

export default ThreeDViewer;
