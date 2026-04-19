import React, { useEffect } from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import Animated, {
  Easing,
  cancelAnimation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { COLORS } from '../theme/colors';

type ShareButtonProps = {
  onPress?: () => void;
};

export function ShareButton({ onPress }: ShareButtonProps) {
  const glintProgress = useSharedValue(0);
  const pressScale = useSharedValue(1);

  useEffect(() => {
    glintProgress.value = withRepeat(
      withSequence(
        withTiming(1, {
          duration: 1600,
          easing: Easing.linear,
        }),
        withTiming(0, {
          duration: 0,
        })
      ),
      -1,
      false
    );

    return () => {
      cancelAnimation(glintProgress);
      cancelAnimation(pressScale);
    };
  }, [glintProgress, pressScale]);

  const buttonStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: pressScale.value }],
    };
  });

  const glintStyle = useAnimatedStyle(() => {
    return {
      opacity: interpolate(glintProgress.value, [0, 0.16, 0.52, 1], [0, 0, 0.75, 0]),
      transform: [
        { translateX: interpolate(glintProgress.value, [0, 1], [-200, 360]) },
        { rotate: '18deg' },
      ],
    };
  });

  const handlePressIn = () => {
    pressScale.value = withTiming(0.96, {
      duration: 90,
    });
  };

  const handlePressOut = () => {
    pressScale.value = withSequence(
      withTiming(1.02, {
        duration: 110,
      }),
      withSpring(1, {
        damping: 10,
        stiffness: 280,
        mass: 0.7,
      })
    );
  };

  return (
    <Animated.View style={[styles.shareButtonWrap, buttonStyle]}>
      <Pressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.pressable}
      >
        <LinearGradient
          colors={['#B8FFC8', '#7FB3FF']}
          end={{ x: 1, y: 0.6 }}
          start={{ x: 0, y: 0.4 }}
          style={styles.shareButton}
        >
          <View pointerEvents="none" style={styles.glintContainer}>
            <Animated.View style={[styles.glintStrip, glintStyle]}>
              <LinearGradient
                colors={[
                  'rgba(255,255,255,0)',
                  'rgba(255,255,255,0.64)',
                  'rgba(255,255,255,0)',
                ]}
                end={{ x: 1, y: 0.5 }}
                start={{ x: 0, y: 0.5 }}
                style={styles.glintGradient}
              />
            </Animated.View>
          </View>

          <View style={styles.shareButtonContent}>
            <Feather color="#091015" name="share-2" size={18} />
            <Text style={styles.shareButtonText}>SHARE RESULT</Text>
          </View>
        </LinearGradient>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shareButtonWrap: {
    width: '100%',
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: COLORS.shadow,
    shadowOpacity: 0.34,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 14 },
  },
  pressable: {
    width: '100%',
  },
  shareButton: {
    minHeight: 68,
    borderRadius: 18,
    overflow: 'hidden',
  },
  shareButtonContent: {
    minHeight: 68,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  glintContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  glintStrip: {
    position: 'absolute',
    top: -30,
    bottom: -30,
    width: 110,
  },
  glintGradient: {
    flex: 1,
  },
  shareButtonText: {
    color: '#081015',
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
});
