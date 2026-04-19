import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { COLORS } from '../theme/colors';

type VictoryBackgroundProps = {
  title?: string;
  progress: SharedValue<number>;
};

export function VictoryBackground({ progress, title = 'YOU WON' }: VictoryBackgroundProps) {
  const [leadingWord, ...trailingWords] = title.trim().split(/\s+/);
  const trailingText = trailingWords.join(' ');

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(progress.value, [0, 1], [0.18, 1]),
      transform: [
        { scale: interpolate(progress.value, [0, 1], [1.05, 1]) },
        { translateY: interpolate(progress.value, [0, 1], [-26, 0]) },
      ],
    };
  });

  return (
    <Animated.View pointerEvents="none" style={[styles.victoryLayer, containerStyle]}>
      <LinearGradient
        colors={[COLORS.bgTop, '#0A1015', '#08151A', COLORS.bgBottom]}
        locations={[0, 0.25, 0.7, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.victoryGlowLarge} />
      <View style={styles.victoryGlowSmall} />
      <View style={[styles.spark, styles.sparkLeft]} />
      <View style={[styles.spark, styles.sparkRight]} />

      <View style={styles.titleBlock}>
        <View style={styles.titleAura} />
        <Text style={styles.titleText} accessibilityRole="header">
          <Text style={styles.titleTextMint}>{leadingWord}</Text>
          {trailingText ? <Text style={styles.titleTextSpacer}> </Text> : null}
          {trailingText ? <Text style={styles.titleTextBlue}>{trailingText}</Text> : null}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  victoryLayer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  victoryGlowLarge: {
    position: 'absolute',
    top: '20%',
    width: 356,
    height: 356,
    borderRadius: 178,
    backgroundColor: 'rgba(144, 255, 196, 0.10)',
    shadowColor: '#9BFFD0',
    shadowOpacity: 0.55,
    shadowRadius: 120,
    shadowOffset: { width: 0, height: 0 },
  },
  victoryGlowSmall: {
    position: 'absolute',
    top: '42%',
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: 'rgba(106, 158, 255, 0.06)',
    shadowColor: '#88B0FF',
    shadowOpacity: 0.4,
    shadowRadius: 90,
    shadowOffset: { width: 0, height: 0 },
  },
  spark: {
    position: 'absolute',
    width: 18,
    height: 36,
    backgroundColor: 'rgba(130, 203, 255, 0.23)',
    borderRadius: 6,
    opacity: 0.7,
    transform: [{ rotate: '28deg' }],
  },
  sparkLeft: {
    left: -2,
    top: '34%',
  },
  sparkRight: {
    right: 2,
    top: '43%',
    backgroundColor: 'rgba(116, 148, 255, 0.28)',
  },
  titleBlock: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleAura: {
    position: 'absolute',
    width: 260,
    height: 98,
    borderRadius: 49,
    backgroundColor: 'rgba(118, 255, 188, 0.18)',
    shadowColor: '#92FFC8',
    shadowOpacity: 0.45,
    shadowRadius: 64,
    shadowOffset: { width: 0, height: 0 },
  },
  titleText: {
    fontSize: 56,
    fontWeight: '800',
    letterSpacing: 8,
    textAlign: 'center',
  },
  titleTextMint: {
    color: '#70F1BB',
    textShadowColor: 'rgba(118, 255, 188, 0.36)',
    textShadowRadius: 24,
  },
  titleTextSpacer: {
    color: 'transparent',
  },
  titleTextBlue: {
    color: '#76AAFF',
    textShadowColor: 'rgba(119, 167, 255, 0.36)',
    textShadowRadius: 24,
  },
});
