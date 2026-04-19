import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';
import { COLORS } from '../theme/colors';

const formatNumber = (value: number) => {
  return new Intl.NumberFormat('en-US').format(value);
};

type RankSectionProps = {
  rank: number;
  totalPlayers: number;
  progress: SharedValue<number>;
  startingTranslateY: number;
};

export function RankSection({
  rank,
  totalPlayers,
  progress,
  startingTranslateY,
}: RankSectionProps) {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: progress.value,
      transform: [
        { translateY: interpolate(progress.value, [0, 1], [startingTranslateY, 0]) },
        { scale: interpolate(progress.value, [0, 1], [0.98, 1]) },
      ],
    };
  }, [startingTranslateY]);

  return (
    <Animated.View style={[styles.rankSection, animatedStyle]}>
      <View style={styles.rankRow}>
        <MaterialCommunityIcons color="#85A7FF" name="trophy-outline" size={16} />
        <Text style={styles.rankLabel}>
          RANK <Text style={styles.rankValue}>#{rank}</Text>{' '}
          <Text style={styles.rankTotal}>OF {formatNumber(totalPlayers)}</Text>
        </Text>
      </View>
      <LinearGradient
        colors={['rgba(181, 255, 217, 0.15)', 'rgba(145, 201, 255, 0.95)', 'rgba(127, 255, 204, 0.55)']}
        end={{ x: 1, y: 0.5 }}
        start={{ x: 0, y: 0.5 }}
        style={styles.rankProgress}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  rankSection: {
    alignItems: 'center',
    gap: 14,
    marginTop: 14,
  },
  rankRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rankLabel: {
    color: COLORS.textPrimary,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  rankValue: {
    color: '#FFFFFF',
  },
  rankTotal: {
    color: '#6F95E5',
    fontWeight: '700',
  },
  rankProgress: {
    width: '72%',
    height: 3,
    borderRadius: 999,
  },
});
