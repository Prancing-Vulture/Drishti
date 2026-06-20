import { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Position } from '../types/defects';

interface DefectMarkerGroup {
  sphere: THREE.Mesh;
  ring: THREE.Mesh;
  id: string;
  pulseTime: number;
}

export const useThreeScene = (canvasRef: React.RefObject<HTMLCanvasElement>) => {
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelRef = useRef<THREE.Group | null>(null);
  const markersRef = useRef<Map<string, DefectMarkerGroup>>(new Map());
  const raycasterRef = useRef(new THREE.Raycaster());
  const mouseRef = useRef(new THREE.Vector2());
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x080f1a);
    scene.fog = new THREE.Fog(0x080f1a, 100, 500);
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 8, 20);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowShadowMap;
    rendererRef.current = renderer;

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.9);
    directionalLight.position.set(15, 20, 10);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.far = 100;
    scene.add(directionalLight);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.5;
    controls.enableZoom = true;
    controlsRef.current = controls;

    // Load model
    const loader = new GLTFLoader();
    loader.load(
      '/models/747_lufthansa.glb',
      (gltf) => {
        const model = gltf.scene;
        model.scale.set(0.5, 0.5, 0.5);
        model.position.y = 0;
        scene.add(model);
        modelRef.current = model;
        setIsReady(true);
      },
      undefined,
      (error) => {
        console.error('Error loading model:', error);
        // Still mark as ready even if model fails to load
        setIsReady(true);
      }
    );

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      controls.update();

      // Animate markers
      markersRef.current.forEach((marker) => {
        marker.pulseTime += 0.02;
        
        // Pulsing ring scale
        const scale = 1 + Math.sin(marker.pulseTime) * 0.3;
        marker.ring.scale.set(scale, scale, scale);
        
        // Sphere rotation
        marker.sphere.rotation.z += 0.01;
      });

      renderer.render(scene, camera);
    };
    animate();

    // Handle window resize
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      controls.dispose();
    };
  }, [canvasRef]);

  const addMarker = (id: string, position: Position, color: number, severity: string) => {
    if (!sceneRef.current) return;

    // Remove existing marker if any
    removeMarker(id);

    // Create sphere (marker head)
    const sphereGeometry = new THREE.SphereGeometry(0.5, 16, 16);
    const sphereMaterial = new THREE.MeshStandardMaterial({
      color: color,
      emissive: color,
      emissiveIntensity: 0.5,
      roughness: 0.4,
      metalness: 0.8,
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.position.copy(position as any);
    sceneRef.current.add(sphere);

    // Create ring (pulsing indicator)
    const ringGeometry = new THREE.TorusGeometry(0.8, 0.1, 8, 32);
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: color,
      emissive: color,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.9,
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.position.copy(position as any);
    ring.rotation.x = Math.PI / 2.5;
    sceneRef.current.add(ring);

    const markerGroup: DefectMarkerGroup = {
      sphere,
      ring,
      id,
      pulseTime: 0,
    };

    markersRef.current.set(id, markerGroup);
  };

  const removeMarker = (id: string) => {
    const marker = markersRef.current.get(id);
    if (marker && sceneRef.current) {
      sceneRef.current.remove(marker.sphere);
      sceneRef.current.remove(marker.ring);
      marker.sphere.geometry.dispose();
      marker.sphere.material.dispose();
      marker.ring.geometry.dispose();
      marker.ring.material.dispose();
      markersRef.current.delete(id);
    }
  };

  const clearMarkers = () => {
    markersRef.current.forEach((_, id) => {
      removeMarker(id);
    });
  };

  const onCanvasClick = (callback: (point: THREE.Vector3, object: THREE.Object3D) => void) => {
    const handleClick = (event: MouseEvent) => {
      if (!canvasRef.current || !sceneRef.current || !cameraRef.current) return;

      const rect = canvasRef.current.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycasterRef.current.setFromCamera(mouseRef.current, cameraRef.current);

      // Check intersection with markers
      const markerSpheres = Array.from(markersRef.current.values()).map((m) => m.sphere);
      const intersects = raycasterRef.current.intersectObjects(markerSpheres);

      if (intersects.length > 0) {
        const point = intersects[0].point;
        callback(point, intersects[0].object);
      }
    };

    if (!canvasRef.current) return () => {};

    canvasRef.current.addEventListener('click', handleClick);

    return () => {
      canvasRef.current?.removeEventListener('click', handleClick);
    };
  };

  return {
    scene: sceneRef.current,
    renderer: rendererRef.current,
    camera: cameraRef.current,
    controls: controlsRef.current,
    model: modelRef.current,
    isReady,
    addMarker,
    removeMarker,
    clearMarkers,
    onCanvasClick,
  };
};
