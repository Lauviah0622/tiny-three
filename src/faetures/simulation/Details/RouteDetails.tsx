import type { RouteSegment } from '@/libs/types';
import styles from './RouteDetails.module.css';

type Props = {
  route: RouteSegment;
};

function formatVec3(v: readonly [number, number, number], sep: string) {
  return v.map((n) => n.toFixed(1)).join(sep);
}

export function RouteDetails({ route }: Props) {
  const trafficPct = Math.round(route.trafficLevel * 100);
  const isCongested = route.trafficLevel > 0.7;
  const statusColor = isCongested ? '#ff4d4f' : '#1890ff';
  const statusLabel = isCongested ? 'Congested' : 'Normal';

  return (
    <div className={styles.root}>
      <header className={styles.head}>
        <div className={styles.name}>{route.id}</div>
        <div className={styles.id}>route</div>
      </header>

      <div className={styles.statusRow}>
        <span
          className={styles.statusDot}
          style={{
            backgroundColor: statusColor,
            boxShadow: `0 0 10px ${statusColor}`,
          }}
        />
        <span className={styles.statusLabel}>{statusLabel}</span>
      </div>

      <dl className={styles.metrics}>
        <div className={styles.metric}>
          <dt className={styles.metricLabel}>Traffic</dt>
          <dd className={styles.metricValue}>
            <div className={styles.bar}>
              <div
                className={styles.barFill}
                style={{
                  width: `${trafficPct}%`,
                  background: isCongested
                    ? 'linear-gradient(90deg, #faad14, #ff4d4f)'
                    : 'linear-gradient(90deg, #1890ff, #6e56cf)',
                }}
              />
            </div>
            <span className={styles.percent}>{trafficPct}%</span>
          </dd>
        </div>
      </dl>

      <section className={styles.meta}>
        <div className={styles.metaRow}>
          <span className={styles.metaLabel}>From</span>
          <span className={styles.metaValue}>
            {formatVec3(route.from, ', ')}
          </span>
        </div>
        <div className={styles.metaRow}>
          <span className={styles.metaLabel}>To</span>
          <span className={styles.metaValue}>
            {formatVec3(route.to, ', ')}
          </span>
        </div>
      </section>
    </div>
  );
}
