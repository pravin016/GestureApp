import React from 'react';
import { StyleSheet, View } from 'react-native';
import { HandData } from '../types';

interface LandmarksOverlayProps {
  hands: HandData[];
}

export function LandmarksOverlay({ hands }: LandmarksOverlayProps) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {hands.map((hand, index) => {
        return hand.landmarks.map((landmark, lIndex) => {
          // MediaPipe provides x and y in 0-1 range. We need to scale it by screen size.
          // Since we are overlaying, we can use percentage strings.
          return (
            <View
              key={`${index}-${lIndex}`}
              style={[
                styles.landmark,
                {
                  left: `${landmark.x * 100}%`,
                  top: `${landmark.y * 100}%`,
                },
              ]}
            />
          );
        });
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  landmark: {
    position: 'absolute',
    width: 6,
    height: 6,
    backgroundColor: 'red',
    borderRadius: 3,
    transform: [{ translateX: -3 }, { translateY: -3 }],
  },
});
