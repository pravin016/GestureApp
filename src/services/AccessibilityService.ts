import { NativeModules } from 'react-native';

const { AccessibilityModule } = NativeModules;

export interface IAccessibilityService {
  checkAccessibilityPermission(): Promise<boolean>;
  openAccessibilitySettings(): void;
  performAction(actionName: 'BACK' | 'HOME' | 'RECENTS' | 'NOTIFICATIONS' | 'QUICK_SETTINGS'): Promise<boolean>;
  dispatchSwipe(direction: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'): Promise<boolean>;
  dispatchTap(): Promise<boolean>;
}

export const AccessibilityService = AccessibilityModule as IAccessibilityService;
