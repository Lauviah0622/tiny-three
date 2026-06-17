import type { HeatZone } from '@/libs/types';

type Props = {
  zones: HeatZone[];
};

export function HeatZones({ zones }: Props) {
  return (
    <>
      {zones.map((zone) => (
        <mesh
          key={zone.id}
          position={zone.position}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <circleGeometry args={[zone.radius, 48]} />
          <meshBasicMaterial
            color="#ff4d4f"
            transparent
            opacity={0.15 + zone.intensity * 0.35}
            depthWrite={false}
          />
        </mesh>
      ))}
    </>
  );
}
