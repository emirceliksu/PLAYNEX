'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

// Templates remount on every navigation, so each page settles into place once, as the design
// direction's page transition describes, while the shell around it stays still.
export default function PlatformTemplate({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
