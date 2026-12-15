'use client';

import { useEffect } from 'react';

// The taste-skill kit scripts, in the starter's order. They rewrite parts of the DOM (the phone menu sheet, the
// fragments' loops, the moment's filter), so they load only after React has hydrated the page: loaded earlier,
// a hydration mismatch would make React re-render the tree and drop their work.
const KIT_SCRIPTS = ['system.js', 'motion/motion.js', 'layout/layout.js', 'diagrams/mount.js'] as const;

export default function KitScripts({ base }: { base: string }) {
  useEffect(() => {
    for (const path of KIT_SCRIPTS) {
      const src = `${base}/assets/${path}`;
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const script = document.createElement('script');
      script.type = 'module';
      script.src = src;
      document.body.append(script);
    }
  }, [base]);

  return null;
}
