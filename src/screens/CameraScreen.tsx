import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { HandTrackingCamera } from '../camera/HandTrackingCamera';
import { LandmarksOverlay } from '../components/LandmarksOverlay';
import { gestureDetector } from '../gesture/GestureDetector';
import { gestureMapper } from '../gesture/GestureMapper';
import { HandData, GestureType } from '../types';

export function CameraScreen() {
  const [hands, setHands] = useState<HandData[]>([]);
  const [currentGesture, setCurrentGesture] = useState<GestureType>('NONE');

  const onHandsDetected = useCallback((detectedHands: HandData[]) => {
    setHands(detectedHands);
    
    if (detectedHands.length > 0) {
      const gesture = gestureDetector.detect(detectedHands);
      if (gesture !== 'NONE') {
        setCurrentGesture(gesture);
        gestureMapper.executeActionForGesture(gesture);
      }
    } else {
      setCurrentGesture('NONE');
    }
  }, []);

  return (
    <View style={styles.container}>
      <HandTrackingCamera onHandsDetected={onHandsDetected} />
      <LandmarksOverlay hands={hands} />
      
      <View style={styles.overlay}>
        <Text style={styles.text}>Gesture: {currentGesture}</Text>
        {hands.length > 0 && (
          <Text style={styles.subtext}>
            Hand: {hands[0].handedness} ({(hands[0].score * 100).toFixed(0)}%)
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
  overlay: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtext: {
    color: 'white',
    fontSize: 14,
    marginTop: 5,
  }
});
