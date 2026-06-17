'use client';
import dynamic from 'next/dynamic';
import styles from './style.module.css';
import { useEffect } from 'react';
import { Timeline } from './Timeline';
import { useSimulationStore } from '@/libs/store/states';
import { fetchFactoryLayout, fetchSimulationFrames } from '@/libs/mock-api';
import { Details } from "./Details";
import { Scenario } from './Scenario';

const SceneCanvas = dynamic(() => import('./SceneCanvas'), {
  ssr: false,
});

/**
 * @claude do
 * 幫我把整個 Viewer 弄的漂亮一點，專注於整個 Layout 就好，不用深入個別的 part
 * - 有需要的話，可以幫 SceneCanvas 加上 wrapper
 * - 你可以自由調整所以 styling，包含 JSX 內部以及 Timeline.module.css ，讓他好看一點，但背景是黑底
 * @reply: Layout 重新整理：grid 多了 header row（細的頂部品牌條 + 即時狀態）、
 *   左右側 aside 改成「panel header + body」兩段結構（保留原本的 "Scenario List" /
 *   "123" 文字內容，沒動到個別 part 內部）。整個 viewer 加上 10px gap、10px padding、
 *   黑底 + 淡紫 radial 光暈。.scene 直接加上 rounded panel 樣式（overflow:hidden、
 *   微邊框、漸層底），所以沒額外包 SceneCanvas wrapper — 它原本就用 grid-area 自己定位。
 *   也順手清掉這檔案沒用到的 import（Stats、useRef）。
 * @status: done
 */

export default function Viewer() {
  const { setMachines, setFrames, setFrameIndex, frames, frameIndex } =
    useSimulationStore();

  useEffect(() => {
    async function load() {
      const [layout, simulationFrames] = await Promise.all([
        fetchFactoryLayout(),
        fetchSimulationFrames(),
      ]);
      console.log({
        layout,
        simulationFrames,
      });

      setMachines(layout);
      setFrames(simulationFrames);
    }

    load();
  }, []);

  return (
    <div className={styles.viewer}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <span className={styles.brandDot} aria-hidden />
          <span className={styles.brandTitle}>Factory Simulation</span>
        </div>
        <div className={styles.topbarMeta}>
          <span className={styles.metaLabel}>FRAMES</span>
          <span className={styles.metaValue}>
            {String(frames.length).padStart(4, '0')}
          </span>
        </div>
      </header>

      {/* the whole list of the item */}
      <aside className={`${styles.panel} ${styles.left}`}>
        <div className={styles.panelHeader}>Scenario List</div>
        <div className={styles.panelBody} >

          <Scenario/>
        </div>
      </aside>

      {/* the main part of three simulation and display */}
      <SceneCanvas />

      {/* the detail of the selection */}
      <aside className={`${styles.panel} ${styles.right}`}>
        <div className={styles.panelHeader}>Details</div>
        <div className={styles.panelBody}>
          <Details />
        </div>
      </aside>

      {/* The bottom of the console */}
      <footer className={styles.footer}>
        <Timeline
          frameCount={frames.length - 1}
          frameIndex={frameIndex}
          onChange={(value) => {
            setFrameIndex(value);
          }}
        />
      </footer>
    </div>
  );
}
