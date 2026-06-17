import { Slider } from 'radix-ui';
import { AxisBottom } from '@visx/axis';
import { scaleTime } from '@visx/scale';
import { DateTime } from 'luxon';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSimulationStore } from '@/libs/store/states';
import styles from './Timeline.module.css';

/**
 * @claude do
 * 下面有我寫的 Timeline，但顯示出來有點醜。想請你把他弄成一個比較漂亮的版本
 * - 一樣吃 frames 的長度
 * - 時間一樣從我設定的開始
 * - 你可以自由調整所以 styling，包含 JSX 內部以及 Timeline.module.css ，讓他好看一點，但背景是黑底
 * - 應該能使用既有 library 做到？
 * - 我想介面應該可以保持一致，如果有需要調整可以問我
 * @reply: 重寫成一個合併的 Timeline 元件（TimeAxis 內聯掉了）。
 *   外部 props 保持不變；slider 由 defaultValue 改成 value（受控），這樣
 *   外部 store 改 frameIndex（例如 autoplay）時拇指會跟著動。
 *   使用 ResizeObserver 量 track 寬度，再把 visx 的 scale range 對齊到該寬度，
 *   所以 axis tick 永遠對得上 slider 的位置；axis tick 數量也會依寬度自適應。
 *   視覺：黑底 + 淡紫光暈、tabular-nums 的大型當前時間、漸層 range bar、
 *   發光拇指 + focus ring。CSS 全改寫於 Timeline.module.css。
 * @status: done
 */

type TimelineProps = {
  frameIndex: number;
  frameCount: number;
  onChange: (frameIndex: number) => void;
};

const TIME_START = '2026-06-01T00:00:00Z';
const AXIS_HEIGHT = 26;

const tickLabelProps = {
  fill: 'rgba(255, 255, 255, 0.55)',
  fontSize: 10.5,
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  textAnchor: 'middle',
  letterSpacing: 0.4,
} as const;

function formatTime(dt: DateTime) {
  return dt.toUTC().toFormat('HH:mm:ss');
}

/**
 * @claude do
 * 新增一個 play button，但只要 button 就好了，不用幫我新增狀態什麼的
 * @reply: 加在 slider 左側，type="button" 純 UI，沒掛 onClick / 沒加 state。
 *   icon 用 inline SVG（play triangle）。樣式在 .controls / .playButton。
 * @status: done
 * @claude do
 * 幫我把整個 button 獨立出來，然後用 Component 的形式放進來。button 吃 isPlaying, onChange 這兩個 props
 */

export function Timeline(props: TimelineProps) {
  const { frames } = useSimulationStore();
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      setTrackWidth(entry.contentRect.width - 10);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const startTime = useMemo(
    () => DateTime.fromISO(TIME_START, { zone: 'utc' }),
    [],
  );
  const durationSeconds = Math.max(frames.length, 1);
  const endTime = useMemo(
    () => startTime.plus({ seconds: durationSeconds - 1 }),
    [startTime, durationSeconds],
  );

  const xScale = useMemo(
    () =>
      scaleTime({
        domain: [startTime.toJSDate(), endTime.toJSDate()],
        range: [0, Math.max(trackWidth, 1)],
      }),
    [startTime, endTime, trackWidth],
  );

  const currentTime = startTime.plus({ seconds: props.frameIndex });
  const numTicks = Math.max(2, Math.floor(trackWidth / 96));

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerGroup}>
          <span className={styles.label}>NOW</span>
          <span className={styles.timeValue}>{formatTime(currentTime)}</span>
        </div>
        <div className={styles.headerGroup}>
          <span className={styles.frameInfo}>
            {String(props.frameIndex).padStart(4, '0')}
            <span className={styles.frameSlash}> / </span>
            {String(props.frameCount).padStart(4, '0')}
          </span>
          <span className={styles.label}>
            {formatTime(startTime)} → {formatTime(endTime)}
          </span>
        </div>
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.playButton} aria-label="Play">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="currentColor"
            aria-hidden
          >
            <path d="M3 1.5 L10 6 L3 10.5 Z" />
          </svg>
        </button>

        <div className={styles.scrubber} ref={trackRef}>
          <Slider.Root
            className={styles.SliderRoot}
            value={[props.frameIndex]}
            max={props.frameCount}
            step={1}
            onValueChange={([value]) => props.onChange(value)}
          >
            <Slider.Track className={styles.SliderTrack}>
              <Slider.Range className={styles.SliderRange} />
            </Slider.Track>
            <Slider.Thumb
              className={styles.SliderThumb}
              aria-label="Timeline position"
            />
          </Slider.Root>

          {trackWidth > 0 && (
            <svg
              className={styles.axis}
              width={trackWidth}
              height={AXIS_HEIGHT}
              aria-hidden
            >
              <AxisBottom
                top={0}
                scale={xScale}
                numTicks={numTicks}
                stroke="rgba(255, 255, 255, 0.18)"
                tickStroke="rgba(255, 255, 255, 0.3)"
                tickLength={5}
                tickLabelProps={tickLabelProps}
                tickFormat={(d) =>
                  DateTime.fromJSDate(d as Date)
                    .toUTC()
                    .toFormat('HH:mm:ss')
                }
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}
