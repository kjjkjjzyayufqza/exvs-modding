'use client';

import { useEffect } from 'react';

export function TutorialDirectoryAnchor() {
  useEffect(() => {
    function reveal() {
      const target = document.getElementById(window.location.hash.slice(1));
      const section = target?.closest('details[data-tutorial-category]');
      if (!(section instanceof HTMLDetailsElement) || section.open) return;

      section.open = true;
      section.scrollIntoView({ block: 'start' });
    }

    reveal();
    window.addEventListener('hashchange', reveal);
    return () => window.removeEventListener('hashchange', reveal);
  }, []);

  return null;
}
