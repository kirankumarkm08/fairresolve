// Shared motion tokens. Only transform and opacity are animated.
// CSS reveals (styles.css: .reveal, .hero-in) mirror these values.
export const ease = [0.22, 1, 0.36, 1] as const;
export const duration = { fast: 0.2, base: 0.4, slow: 0.6 } as const;
export const spring = { stiffness: 120, damping: 30 } as const;
