import { Easing } from "remotion";

export const HMK_EASING = {
  snappyIn: Easing.bezier(0.22, 1, 0.36, 1),
  gentleOut: Easing.bezier(0.4, 0, 0.2, 1),
} as const;

export const HMK_SPRING = {
  cardPop: { damping: 22, stiffness: 105, mass: 1.1 },
  cardDock: { damping: 24, stiffness: 120, mass: 1.0 },
} as const;
