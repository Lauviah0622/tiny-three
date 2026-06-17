import { Line } from '@react-three/drei';
import type { RouteSegment } from '@/libs/types';

type Props = {
  route: RouteSegment;
  selected: boolean;
  onSelect: (routeId: string) => void;
};

export function RouteLine({ route, selected, onSelect }: Props) {
  const baseColor = route.trafficLevel > 0.7 ? '#ff4d4f' : '#1890ff';
  const lineWidth = 10 + route.trafficLevel * 6;

  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onSelect(route.id);
      }}
    >
      {selected && (
        <Line
          points={[route.from, route.to]}
          lineWidth={lineWidth + 8}
          color={baseColor}
          transparent
          opacity={0.35}
        />
      )}
      <Line
        points={[route.from, route.to]}
        lineWidth={lineWidth}
        color={selected ? '#ffffff' : baseColor}
      />
    </group>
  );
}
