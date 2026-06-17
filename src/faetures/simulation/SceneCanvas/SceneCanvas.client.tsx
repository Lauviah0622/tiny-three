// ask 用 .client.tsx 這是常態嗎？

// features/simulation-viewer/SceneCanvas.client.tsx
'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stats } from '@react-three/drei';
import styles from './SceneCanvas.module.css';
import { FactoryScene } from './FactoryScene';
import { useEffect, useRef } from 'react';


const CustomStat = () => {
   const statContainerRef = useRef<HTMLDivElement>(
    document.createElement('div'),
  );

  const node = useRef(document.createElement('div'));

  useEffect(() => {
    node.current.id = 'test';
    if (!statContainerRef.current) {
      return;
    }

    statContainerRef.current.appendChild(node.current);

    return () => {
      if (!statContainerRef.current) {
        return;
      }

      statContainerRef.current.removeChild(node.current);
    };
  }, []);
  return (
    <>
      <div className={styles.stat} ref={statContainerRef}></div>
      <Stats parent={node} className={styles.stat} />
    </>
  );
}

/**
 * @claude do
 * split the SceneCanvas's Descendant module and used file into the new folder to make abstraction boundary clear
 * @reply: Moved SceneCanvas and its in-tree descendants (FactoryScene,
 *   MachineMesh, RouteLines, HeatZones) plus SceneCanvas.module.css into
 *   src/faetures/simulation/SceneCanvas/. Added an index.ts barrel that
 *   re-exports the default, so Viewer's dynamic import is now
 *   `import('./SceneCanvas')` — the surface area of the folder is just the
 *   default-exported component. Sibling imports inside the folder didn't need
 *   path changes (all still relative).
 * @status: done
 */

export default function SceneCanvas() {
  return (
    <main className={styles.scene}>
      <Canvas
        camera={{ position: [6, 6, 8], fov: 45 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
        }}
        className={styles.canvas}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 8, 4]} intensity={1.2} />
        <OrbitControls makeDefault />

        <FactoryScene />

        <gridHelper args={[12, 12]} />
      </Canvas>
      <CustomStat />
    </main>
  );
}
