import { GestureType, ActionType } from '../types';
import { AccessibilityService } from '../services/AccessibilityService';

class GestureMapper {
  private map: Record<GestureType, ActionType> = {
    SWIPE_UP: 'SCROLL_DOWN', // mapped to scroll down / next reel
    SWIPE_DOWN: 'SCROLL_UP',
    SWIPE_LEFT: 'SWIPE_LEFT',
    SWIPE_RIGHT: 'SWIPE_RIGHT',
    PINCH: 'TAP',
    OPEN_PALM: 'NONE',
    CLOSED_FIST: 'BACK',
    THUMB_UP: 'HOME',
    VICTORY: 'RECENTS',
    NONE: 'NONE',
  };

  private lastActionTime = 0;
  private actionCooldown = 1000; // 1 second cooldown to avoid spamming

  public async executeActionForGesture(gesture: GestureType) {
    const action = this.map[gesture];
    if (action === 'NONE') return;

    const now = Date.now();
    if (now - this.lastActionTime < this.actionCooldown) return;

    this.lastActionTime = now;
    console.log(`Executing Action: ${action} for Gesture: ${gesture}`);

    try {
      switch (action) {
        case 'BACK':
        case 'HOME':
        case 'RECENTS':
        case 'NOTIFICATIONS':
        case 'QUICK_SETTINGS':
          await AccessibilityService.performAction(action);
          break;
        case 'SCROLL_UP':
          await AccessibilityService.dispatchSwipe('UP'); // check direction mapping
          break;
        case 'SCROLL_DOWN':
          await AccessibilityService.dispatchSwipe('DOWN');
          break;
        case 'SWIPE_LEFT':
          await AccessibilityService.dispatchSwipe('LEFT');
          break;
        case 'SWIPE_RIGHT':
          await AccessibilityService.dispatchSwipe('RIGHT');
          break;
        case 'TAP':
          await AccessibilityService.dispatchTap();
          break;
      }
    } catch (e) {
      console.warn("Failed to execute action:", e);
    }
  }
}

export const gestureMapper = new GestureMapper();
