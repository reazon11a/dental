import { useLayoutEffect, useRef } from 'react';
import { loadAnimations } from '../utils/loadAnimations';

function createToothShape(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(-0.54, 0.28);
  shape.bezierCurveTo(-0.62, 0.66, -0.3, 0.88, 0, 0.85);
  shape.bezierCurveTo(0.34, 0.88, 0.62, 0.65, 0.54, 0.28);
  shape.bezierCurveTo(0.49, 0.02, 0.31, -0.12, 0.25, -0.46);
  shape.bezierCurveTo(0.21, -0.72, 0.09, -0.78, 0, -0.47);
  shape.bezierCurveTo(-0.09, -0.78, -0.21, -0.72, -0.25, -0.46);
  shape.bezierCurveTo(-0.31, -0.12, -0.49, 0.02, -0.54, 0.28);
  return shape;
}

export function ThreeTooth() {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(max-width: 767px)').matches
    ) {
      return undefined;
    }

    let cancelled = false;
    let cleanupScene = () => {};

    const initializeScene = async () => {
      const probeCanvas = document.createElement('canvas');
      const probeContext = probeCanvas.getContext('webgl2', {
        powerPreference: 'low-power',
      });
      if (!probeContext) return;
      probeContext.getExtension('WEBGL_lose_context')?.loseContext();

      const [THREE, { gsap }] = await Promise.all([
        import('three'),
        loadAnimations(),
      ]);
      if (cancelled) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
      camera.position.z = 4;

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      container.appendChild(renderer.domElement);
      container.classList.add('webgl-ready');

      const tooth = new THREE.Group();
      const toothGeometry = new THREE.ExtrudeGeometry(createToothShape(THREE), {
        depth: 0.22,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.065,
        bevelThickness: 0.065,
        curveSegments: 18,
      });
      toothGeometry.center();

      const toothMesh = new THREE.Mesh(
        toothGeometry,
        new THREE.MeshPhysicalMaterial({
          color: 0xfaf9f4,
          roughness: 0.24,
          metalness: 0,
          clearcoat: 0.5,
          clearcoatRoughness: 0.2,
        }),
      );
      tooth.add(toothMesh);
      scene.add(tooth);

      const orbit = new THREE.Mesh(
        new THREE.TorusGeometry(0.94, 0.009, 8, 96),
        new THREE.MeshBasicMaterial({ color: 0x1d5a50, transparent: true, opacity: 0.42 }),
      );
      orbit.rotation.set(0.18, 0.12, -0.3);
      scene.add(orbit);

      scene.add(new THREE.HemisphereLight(0xffffff, 0xc3d0c8, 2.2));

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
      keyLight.position.set(-2, 3, 4);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xc5e1d7, 1.2);
      fillLight.position.set(3, -1, 2);
      scene.add(fillLight);

      const draw = () => renderer.render(scene, camera);
      const resize = () => {
        const { width, height } = container.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        draw();
      };

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
      resize();

      const animationContext = gsap.context(() => {
        gsap.to(tooth.rotation, {
          y: 0.22,
          z: 0.08,
          duration: 3.8,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
        gsap.to(orbit.rotation, {
          z: orbit.rotation.z + Math.PI * 2,
          duration: 24,
          ease: 'none',
          repeat: -1,
        });
      }, container);

      let isVisible = false;
      const renderWhileVisible = () => draw();
      const visibilityObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting === isVisible) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          gsap.ticker.add(renderWhileVisible);
          draw();
        } else {
          gsap.ticker.remove(renderWhileVisible);
        }
      });
      visibilityObserver.observe(container);

      cleanupScene = () => {
        gsap.ticker.remove(renderWhileVisible);
        animationContext.revert();
        visibilityObserver.disconnect();
        resizeObserver.disconnect();
        toothGeometry.dispose();
        toothMesh.material.dispose();
        orbit.geometry.dispose();
        orbit.material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        container.classList.remove('webgl-ready');
      };
    };

    initializeScene().catch((error) => {
      if (!cancelled) {
        console.error('Unable to initialize the 3D dental illustration.', error);
      }
    });

    return () => {
      cancelled = true;
      cleanupScene();
    };
  }, []);

  return (
    <div ref={containerRef} className="three-tooth" aria-hidden="true">
      <svg className="three-tooth-fallback" viewBox="0 0 120 140" fill="none">
        <circle className="three-tooth-orbit" cx="60" cy="70" r="52" />
        <path
          d="M37 24c-13 0-22 10-22 25 0 16 8 29 12 43 4 14 6 25 13 25 6 0 8-12 12-22 2-6 5-10 8-10s6 4 8 10c4 10 6 22 12 22 7 0 9-11 13-25 4-14 12-27 12-43 0-15-9-25-22-25-9 0-15 4-19 6-2 1-3 1-5 0-4-2-10-6-20-6Z"
          className="three-tooth-silhouette"
        />
      </svg>
    </div>
  );
}
