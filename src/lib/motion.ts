export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_SPRING = {
  type: 'spring',
  stiffness: 280,
  damping: 26,
  mass: 0.8,
} as const;
