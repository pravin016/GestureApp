import { HandData, GestureType } from '../types';

class GestureDetector {
  private history: { x: number; y: number; time: number }[] = [];

  detect(hands: HandData[]): GestureType {
    if (hands.length === 0) return 'NONE';

    const hand = hands[0];
    const landmarks = hand.landmarks;

    if (landmarks.length < 21) return 'NONE';

    this.updateHistory(landmarks);

    const swipe = this.detectSwipe();
    if (swipe !== 'NONE') return swipe;

    if (this.isOpenPalm(landmarks)) return 'OPEN_PALM';
    if (this.isClosedFist(landmarks)) return 'CLOSED_FIST';
    if (this.isPinch(landmarks)) return 'PINCH';
    if (this.isVictory(landmarks)) return 'VICTORY';
    if (this.isThumbUp(landmarks)) return 'THUMB_UP';

    return 'NONE';
  }

  private updateHistory(landmarks: any) {
    const center = landmarks[9]; // Middle finger MCP
    const now = Date.now();
    this.history.push({ x: center.x, y: center.y, time: now });
    
    // Keep only last 500ms
    this.history = this.history.filter(h => now - h.time < 500);
  }

  private detectSwipe(): GestureType {
    if (this.history.length < 5) return 'NONE';
    
    const start = this.history[0];
    const end = this.history[this.history.length - 1];
    
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    
    // MediaPipe coordinates: x is 0(left) to 1(right), y is 0(top) to 1(bottom)
    const threshold = 0.2; 
    
    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx > threshold) return 'SWIPE_RIGHT';
      if (dx < -threshold) return 'SWIPE_LEFT';
    } else {
      if (dy > threshold) return 'SWIPE_DOWN';
      if (dy < -threshold) return 'SWIPE_UP';
    }
    
    return 'NONE';
  }

  private isOpenPalm(landmarks: any): boolean {
    return (
      landmarks[8].y < landmarks[6].y &&
      landmarks[12].y < landmarks[10].y &&
      landmarks[16].y < landmarks[14].y &&
      landmarks[20].y < landmarks[18].y
    );
  }

  private isClosedFist(landmarks: any): boolean {
    return (
      landmarks[8].y > landmarks[6].y &&
      landmarks[12].y > landmarks[10].y &&
      landmarks[16].y > landmarks[14].y &&
      landmarks[20].y > landmarks[18].y
    );
  }

  private isPinch(landmarks: any): boolean {
    const thumbTip = landmarks[4];
    const indexTip = landmarks[8];
    const dist = Math.sqrt(
      Math.pow(thumbTip.x - indexTip.x, 2) + Math.pow(thumbTip.y - indexTip.y, 2)
    );
    return dist < 0.05;
  }

  private isVictory(landmarks: any): boolean {
    return (
      landmarks[8].y < landmarks[6].y &&
      landmarks[12].y < landmarks[10].y &&
      landmarks[16].y > landmarks[14].y &&
      landmarks[20].y > landmarks[18].y
    );
  }

  private isThumbUp(landmarks: any): boolean {
    return (
      landmarks[4].y < landmarks[3].y &&
      landmarks[8].y > landmarks[6].y &&
      landmarks[12].y > landmarks[10].y &&
      landmarks[16].y > landmarks[14].y &&
      landmarks[20].y > landmarks[18].y
    );
  }
}

export const gestureDetector = new GestureDetector();
