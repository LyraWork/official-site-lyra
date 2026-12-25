'use client';

import { useEffect, useRef } from 'react';

interface StaticV6ScriptsProps {
  /** Original inline scripts in the exact order supplied by the UI document. */
  scripts: string[];
  /** Prefix used to identify injected script elements during inspection and cleanup. */
  scriptIdPrefix: string;
}

/** Runs delivered scripts after hydration so their DOM changes cannot race React. */
export default function StaticV6Scripts({ scripts, scriptIdPrefix }: StaticV6ScriptsProps) {
  /** Prevents non-idempotent UI scripts from running twice during development checks. */
  const hasExecuted = useRef(false);

  useEffect(() => {
    // Executes language, layout, and form scripts only after hydration completes.
    if (hasExecuted.current) return;
    hasExecuted.current = true;

    scripts.forEach((script, index) => {
      const scriptElement = document.createElement('script');
      scriptElement.id = `${scriptIdPrefix}-script-${index}`;
      scriptElement.textContent = script;
      document.body.appendChild(scriptElement);
    });
  }, [scriptIdPrefix, scripts]);

  /**
   * Restores deep links such as `/#faq` after hydration.
   *
   * The footer of the non-home pages links to the home page FAQ section. Next's
   * client router resets the scroll position once it takes over the hard
   * navigation, which cancels the browser's own anchor scroll and leaves the
   * visitor at the top of the page.
   *
   * The anchor is re-applied a few times, but only while the target is still out
   * of place and the visitor has not started scrolling, so a restored scroll
   * position or an impatient visitor is never overridden.
   */
  useEffect(() => {
    const hash = window.location.hash;
    if (hash.length < 2) return;

    let cancelled = false;
    const stop = () => {
      cancelled = true;
    };
    const stopEvents: Array<[string, EventListener]> = [
      ['wheel', stop],
      ['touchstart', stop],
      ['mousedown', stop],
      ['keydown', stop],
    ];
    stopEvents.forEach(([type, handler]) => window.addEventListener(type, handler, { passive: true, once: true }));

    /**
     * Re-applied on a short schedule: the header height is written back into the
     * body padding and fonts/images settle after hydration, so the anchor drifts
     * and a single scroll lands short. Never runs once the visitor scrolls.
     *
     * The position is computed and applied with `window.scrollTo` rather than
     * `scrollIntoView`, because the latter depends on `scroll-padding-top` and is
     * unreliable on mobile Safari.
     */
    const align = () => {
      if (cancelled) return;
      const target = document.querySelector(hash);
      if (!target) return;
      const headerHeight = document.querySelector('.site-header')?.getBoundingClientRect().height ?? 0;
      const top = window.scrollY + target.getBoundingClientRect().top - headerHeight - 18;
      window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
    };

    align();
    const timers = [150, 400, 900, 1600].map((delay) => window.setTimeout(align, delay));
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      stopEvents.forEach(([type, handler]) => window.removeEventListener(type, handler));
    };
  }, []);

  return null;
}
