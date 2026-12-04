'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

export function RouteContent({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  const animation = reduceMotion ? { opacity: 1, y: 0 } : { opacity: [0.72, 1], y: [4, 0] };
  return <motion.div initial={false} animate={animation} transition={{ duration: reduceMotion ? 0 : 0.2 }}>{children}</motion.div>;
}
