export interface Point3D {
  x: number;
  y: number;
  z: number;
}

export interface HandData {
  landmarks: Point3D[];
  handedness: string;
  score: number;
}

export type GestureType =
  | 'OPEN_PALM'
  | 'CLOSED_FIST'
  | 'PINCH'
  | 'VICTORY'
  | 'THUMB_UP'
  | 'SWIPE_UP'
  | 'SWIPE_DOWN'
  | 'SWIPE_LEFT'
  | 'SWIPE_RIGHT'
  | 'NONE';

export type ActionType =
  | 'BACK'
  | 'HOME'
  | 'RECENTS'
  | 'NOTIFICATIONS'
  | 'QUICK_SETTINGS'
  | 'SCROLL_UP'
  | 'SCROLL_DOWN'
  | 'SWIPE_LEFT'
  | 'SWIPE_RIGHT'
  | 'TAP'
  | 'NONE';
