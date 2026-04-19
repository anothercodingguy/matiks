import React from 'react';
import { View, StyleSheet } from 'react-native';
import { StatCard } from './StatCard';

type StatsRowProps = {
  avgSpeedSeconds: number;
  accuracyPercent: number;
};

export function StatsRow({ avgSpeedSeconds, accuracyPercent }: StatsRowProps) {
  return (
    <View style={styles.statsRow}>
      <StatCard
        icon="activity"
        label="AVG SPEED"
        suffix="SEC"
        value={avgSpeedSeconds.toFixed(1)}
      />
      <StatCard icon="target" label="ACCURACY" suffix="%" value={`${accuracyPercent}`} />
    </View>
  );
}

const styles = StyleSheet.create({
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
});
