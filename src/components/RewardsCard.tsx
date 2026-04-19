import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

const formatNumber = (value: number) => {
  return new Intl.NumberFormat('en-US').format(value);
};

type RewardsCardProps = {
  rewardAmount: number;
};

export function RewardsCard({ rewardAmount }: RewardsCardProps) {
  return (
    <LinearGradient
      colors={['rgba(32, 29, 36, 0.92)', 'rgba(23, 27, 35, 0.96)']}
      end={{ x: 1, y: 1 }}
      start={{ x: 0, y: 0 }}
      style={styles.rewardsCard}
    >
      <View style={styles.rewardsTextWrap}>
        <Text style={styles.rewardsLabel}>EARNED REWARDS</Text>
        <Text style={styles.rewardsValue}>
          +{formatNumber(rewardAmount)} <Text style={styles.rewardsUnit}>TOKENS</Text>
        </Text>
      </View>

      <LinearGradient
        colors={['rgba(175, 255, 204, 0.30)', 'rgba(210, 255, 226, 0.12)']}
        end={{ x: 1, y: 1 }}
        start={{ x: 0, y: 0 }}
        style={styles.rewardIconTile}
      >
        <MaterialCommunityIcons color={COLORS.success} name="currency-usd" size={26} />
      </LinearGradient>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  rewardsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(228, 234, 255, 0.08)',
    paddingHorizontal: 18,
    paddingVertical: 18,
    minHeight: 98,
  },
  rewardsTextWrap: {
    gap: 6,
  },
  rewardsLabel: {
    color: COLORS.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  rewardsValue: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  rewardsUnit: {
    color: COLORS.mint,
  },
  rewardIconTile: {
    width: 58,
    height: 58,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(232, 255, 238, 0.08)',
  },
});
