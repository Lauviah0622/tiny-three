import { Html } from '@react-three/drei';
import type { Machine, MachineFrame, MachineStatus } from '@/libs/types';

type Props = {
  machine: Machine;
  frame?: MachineFrame;
  selected: boolean;
  onSelect: (machineId: string) => void;
};

type RGCColor = string;

const COLOR_SCHEME: Record<MachineStatus, RGCColor> = {
  error: '#ff4d4f',
  warning: '#faad14',
  idle: '#999999',
  normal: '#52c41a',
};

export function MachineMesh({ machine, frame, selected, onSelect }: Props) {
  const { status = 'normal' } = frame ?? {};

  const color = COLOR_SCHEME[status];

  return (
    <group position={machine.position}>
      <mesh onClick={() => onSelect(machine.id)}>
        <boxGeometry args={machine.size} />
        <meshStandardMaterial
          color={color}
          emissive={selected ? color : '#000000'}
          emissiveIntensity={selected ? 0.35 : 0}
        />
      </mesh>

      <Html position={[0, machine.size[1] + 0.35, 0]} center>
        <div className="rounded bg-black/70 px-2 py-1 text-xs text-white">
          {machine.name}
        </div>
      </Html>
    </group>
  );
}
