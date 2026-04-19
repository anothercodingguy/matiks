import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { Canvas, Circle, Group, RoundedRect } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';

type ParticleDescriptor = {
  id: number;
  color: string;
  distanceX: number;
  distanceY: number;
  gravity: number;
  width: number;
  height: number;
  rotation: number;
  fadeStart: number;
  kind: 'dot' | 'strip';
  scale: number;
};

type ConfettiParticleProps = {
  originX: number;
  originY: number;
  particle: ParticleDescriptor;
  progress: SharedValue<number>;
};

type ConfettiBurstProps = {
  progress: SharedValue<number>;
  width: number;
  height: number;
};

const PARTICLE_COUNT = 28;
const COLORS = ['#B8FFC8', '#7FB3FF', '#9FD6FF', '#FFF6A8', '#FFC16E', '#85F0B6'];

const createSeededRandom = (seed: number) => {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
};

const buildParticles = (): ParticleDescriptor[] => {
  const random = createSeededRandom(42);

  return Array.from({ length: PARTICLE_COUNT }, (_, index) => {
    const spread = random() - 0.5;

    return {
      id: index,
      color: COLORS[index % COLORS.length],
      distanceX: spread * 340,
      distanceY: -(150 + random() * 200),
      gravity: 180 + random() * 110,
      width: 9 + random() * 10,
      height: 4 + random() * 4,
      rotation: (random() - 0.5) * Math.PI * 3.2,
      fadeStart: 0.42 + random() * 0.2,
      kind: random() > 0.35 ? 'strip' : 'dot',
      scale: 0.9 + random() * 0.4,
    };
  });
};

function ConfettiParticle({
  originX,
  originY,
  particle,
  progress,
}: ConfettiParticleProps) {
  const transform = useDerivedValue(() => {
    const t = progress.value;
    const eased = 1 - Math.pow(1 - t, 3);
    const x = originX + particle.distanceX * eased;
    const y = originY + particle.distanceY * eased + particle.gravity * t * t;
    const scale = particle.scale * (1 - t * 0.22);

    return [
      { translateX: x },
      { translateY: y },
      { rotate: particle.rotation * t },
      { scale },
    ];
  });

  const opacity = useDerivedValue(() => {
    const t = progress.value;

    if (t <= 0) {
      return 0;
    }

    if (t < 0.1) {
      return t / 0.1;
    }

    if (t <= particle.fadeStart) {
      return 1;
    }

    return Math.max(0, 1 - (t - particle.fadeStart) / (1 - particle.fadeStart));
  });

  return (
    <Group opacity={opacity} transform={transform}>
      {particle.kind === 'dot' ? (
        <Circle color={particle.color} cx={0} cy={0} r={particle.width * 0.36} />
      ) : (
        <RoundedRect
          color={particle.color}
          height={particle.height}
          r={particle.height / 2}
          width={particle.width}
          x={-particle.width / 2}
          y={-particle.height / 2}
        />
      )}
    </Group>
  );
}

export function ConfettiBurst({ progress, width, height }: ConfettiBurstProps) {
  const particles = useMemo(() => buildParticles(), []);
  const originX = width / 2;
  const originY = height * 0.28;

  return (
    <Canvas pointerEvents="none" style={styles.canvas}>
      {particles.map((particle) => (
        <ConfettiParticle
          key={particle.id}
          originX={originX}
          originY={originY}
          particle={particle}
          progress={progress}
        />
      ))}
    </Canvas>
  );
}

const styles = StyleSheet.create({
  canvas: {
    ...StyleSheet.absoluteFillObject,
  },
});
