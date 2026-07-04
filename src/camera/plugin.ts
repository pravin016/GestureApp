import { VisionCameraProxy, Frame } from 'react-native-vision-camera';

const plugin = VisionCameraProxy.initFrameProcessorPlugin('detectHands');

export function detectHands(frame: Frame): any {
  'worklet';
  if (plugin == null) {
    throw new Error('Failed to load Frame Processor Plugin "detectHands"!');
  }
  return plugin.call(frame);
}
