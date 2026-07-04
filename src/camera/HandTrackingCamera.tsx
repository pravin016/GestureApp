import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Camera, useCameraDevice, useFrameProcessor } from 'react-native-vision-camera';
import { runOnJS } from 'react-native-worklets-core';
import { HandData } from '../types';
import { detectHands } from './plugin';

interface HandTrackingCameraProps {
  onHandsDetected: (hands: HandData[]) => void;
}

export function HandTrackingCamera({ onHandsDetected }: HandTrackingCameraProps) {
  const device = useCameraDevice('front');

  const frameProcessor = useFrameProcessor((frame) => {
    'worklet';
    try {
      const result = detectHands(frame);
      if (result) {
        runOnJS(onHandsDetected)(result);
      }
    } catch (e) {
      console.log('Frame processor error', e);
    }
  }, []);

  if (device == null) return <View style={styles.container} />;

  return (
    <Camera
      style={StyleSheet.absoluteFill}
      device={device}
      isActive={true}
      frameProcessor={frameProcessor}
      pixelFormat="yuv"
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
  },
});
