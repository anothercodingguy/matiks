import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

type ComboBadgeProps = {
  comboCount: number;
  entryScale: SharedValue<number>;
  flamePulse: SharedValue<number>;
};

export function ComboBadge({
  comboCount,
  entryScale,
  flamePulse,
}: ComboBadgeProps) {
  const badgeStyle = useAnimatedStyle(() => {
    const visibleProgress = Math.min(Math.max(entryScale.value, 0), 1);

    return {
      opacity: interpolate(visibleProgress, [0, 1], [0, 1]),
      transform: [
        { scale: entryScale.value },
        { translateY: interpolate(visibleProgress, [0, 1], [22, 0]) },
      ],
    };
  });

  const flameStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(flamePulse.value, [0, 1], [0.74, 1]),
      transform: [{ scale: interpolate(flamePulse.value, [0, 1], [1, 1.18]) }],
    };
  });

  return (
    <Animated.View style={[styles.comboWrap, badgeStyle]}>
      <LinearGradient
        colors={['rgba(150, 255, 201, 0.22)', 'rgba(105, 143, 255, 0.16)']}
        end={{ x: 1, y: 0.8 }}
        start={{ x: 0, y: 0 }}
        style={styles.comboBadge}
      >
        <View style={styles.comboIconBubble}>
          <Animated.Text style={[styles.comboFlame, flameStyle]}>🔥</Animated.Text>
        </View>
        <Text style={styles.comboText}>{comboCount} Combo Streak!</Text>
      </LinearGradient>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  comboWrap: {
    alignItems: 'center',
  },
  comboBadge: {
    minWidth: 214,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(224, 237, 255, 0.18)',
    paddingHorizontal: 18,
    paddingVertical: 13,
    shadowColor: '#83F5BC',
    shadowOpacity: 0.22,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 8 },
  },
  comboIconBubble: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(201, 255, 224, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  comboFlame: {
    fontSize: 18,
  },
  comboText: {
    color: 'rgba(223, 250, 231, 0.96)',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});
