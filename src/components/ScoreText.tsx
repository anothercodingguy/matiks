import React from 'react';
import { StyleSheet, TextInput } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedProps,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';
import { COLORS } from '../theme/colors';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

const formatScore = (value: number) => {
  'worklet';

  const rounded = Math.max(0, Math.round(value));
  const source = `${rounded}`;
  let formatted = '';
  let groupCount = 0;

  for (let index = source.length - 1; index >= 0; index -= 1) {
    formatted = `${source[index]}${formatted}`;
    groupCount += 1;

    if (index > 0 && groupCount % 3 === 0) {
      formatted = `,${formatted}`;
    }
  }

  return formatted;
};

type ScoreTextProps = {
  value: number;
  animatedValue: SharedValue<number>;
  scale: SharedValue<number>;
};

export function ScoreText({ value, animatedValue, scale }: ScoreTextProps) {
  const animatedProps = useAnimatedProps(() => {
    const text = formatScore(animatedValue.value);

    return {
      text,
      defaultValue: text,
    };
  });

  const animatedScoreStyle = useAnimatedStyle(() => {
    const progress = value <= 0 ? 1 : Math.min(animatedValue.value / value, 1);

    return {
      opacity: interpolate(progress, [0, 1], [0.32, 1]),
      transform: [
        { scale: scale.value },
        { translateY: interpolate(progress, [0, 1], [26, 0]) },
      ],
    };
  });

  return (
    <Animated.View style={[styles.scoreWrap, animatedScoreStyle]}>
      <AnimatedTextInput
        animatedProps={animatedProps}
        caretHidden
        contextMenuHidden
        defaultValue={formatScore(0)}
        editable={false}
        pointerEvents="none"
        selectTextOnFocus={false}
        style={styles.scoreText}
        underlineColorAndroid="transparent"
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  scoreWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    color: COLORS.mint,
    fontSize: 74,
    lineHeight: 82,
    fontWeight: '800',
    letterSpacing: -3,
    textAlign: 'center',
    textShadowColor: 'rgba(169, 255, 207, 0.35)',
    textShadowRadius: 28,
    backgroundColor: 'transparent',
    includeFontPadding: false,
    minWidth: '100%',
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
});
