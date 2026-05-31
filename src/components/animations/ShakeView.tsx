import React, { useEffect, useRef } from 'react';
import { Animated, ViewStyle } from 'react-native';

interface Props {
  trigger: boolean;
  children: React.ReactNode;
  style?: ViewStyle;
}

export function ShakeView({ trigger, children, style }: Props) {
  const translateX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (trigger) {
      Animated.sequence([
        Animated.timing(translateX, { toValue: -10, duration: 60, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: 10, duration: 60, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: -8, duration: 60, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: 8, duration: 60, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: -4, duration: 50, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: 4, duration: 50, useNativeDriver: true }),
        Animated.timing(translateX, { toValue: 0, duration: 50, useNativeDriver: true }),
      ]).start();
    }
  }, [trigger]);

  return (
    <Animated.View style={[style, { transform: [{ translateX }] }]}>
      {children}
    </Animated.View>
  );
}
