import type { Machine, MachineStatus } from '@/libs/types';
import { useSimulationStore } from '@/libs/store/states';
import styles from './MachineDetails.module.css';

type Props = {
  machine: Machine;
};

const STATUS_COLOR: Record<MachineStatus, string> = {
  error: '#ff4d4f',
  warning: '#faad14',
  idle: '#9aa0a6',
  normal: '#52c41a',
};

const STATUS_LABEL: Record<MachineStatus, string> = {
  error: 'Error',
  warning: 'Warning',
  idle: 'Idle',
  normal: 'Normal',
};

function formatVec3(v: readonly [number, number, number], sep: string) {
  return v.map((n) => n.toFixed(1)).join(sep);
}

export function MachineDetails({ machine }: Props) {
  const { frames, frameIndex } = useSimulationStore();

  const frame = frames[frameIndex]?.machines.find(
    (mf) => mf.machineId === machine.id,
  );
  const status: MachineStatus = frame?.status ?? 'idle';
  const utilizationPct = Math.round((frame?.utilization ?? 0) * 100);
  const temperature = frame?.temperature;
  const statusColor = STATUS_COLOR[status];

  return (
    <div className={styles.root}>
      <header className={styles.head}>
        <div className={styles.name}>{machine.name}</div>
        <div className={styles.id}>#{machine.id}</div>
      </header>

      <div className={styles.statusRow}>
        <span
          className={styles.statusDot}
          style={{
            backgroundColor: statusColor,
            boxShadow: `0 0 10px ${statusColor}`,
          }}
        />
        <span className={styles.statusLabel}>{STATUS_LABEL[status]}</span>
      </div>

      <dl className={styles.metrics}>
        <div className={styles.metric}>
          <dt className={styles.metricLabel}>Utilization</dt>
          <dd className={styles.metricValue}>
            <div className={styles.bar}>
              <div
                className={styles.barFill}
                style={{ width: `${utilizationPct}%` }}
              />
            </div>
            <span className={styles.percent}>{utilizationPct}%</span>
          </dd>
        </div>

        <div className={styles.metric}>
          <dt className={styles.metricLabel}>Temperature</dt>
          <dd className={styles.metricValue}>
            {temperature != null ? `${temperature.toFixed(1)} °C` : '—'}
          </dd>
        </div>
      </dl>

      <section className={styles.meta}>
        <div className={styles.metaRow}>
          <span className={styles.metaLabel}>Position</span>
          <span className={styles.metaValue}>
            {formatVec3(machine.position, ', ')}
          </span>
        </div>
        <div className={styles.metaRow}>
          <span className={styles.metaLabel}>Size</span>
          <span className={styles.metaValue}>
            {formatVec3(machine.size, ' × ')}
          </span>
        </div>
      </section>
    </div>
  );
}
