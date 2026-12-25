'use client';

import { useEffect } from 'react';

/** The geofence switches to its narrow layout at this width, same as the CSS. */
const MOBILE_QUERY = '(max-width: 760px)';
const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Narrow screens only: the map labels are pinned to safe spots down the sides of
 * the geofence card and connected back to their map anchor with an L-shaped
 * leader line.
 *
 * On desktop each label sits directly above its anchor. Once the card narrows,
 * the labels are wider relative to the map and the outer ones would hang past
 * the map area, so they are moved inside and the leader line keeps them tied to
 * the exact point they describe without shrinking the label text.
 */
export default function SecurityLeaders() {
  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_QUERY);
    let frame = 0;

    /** Rebuilds the leader overlay from the current tag and anchor geometry. */
    const draw = () => {
      const box = document.querySelector<HTMLElement>('.security-geofence');
      if (!box) return;

      const existing = box.querySelector<SVGSVGElement>('.security-geofence__leaders');
      if (!mobile.matches) {
        existing?.remove();
        return;
      }

      const boxRect = box.getBoundingClientRect();
      if (!boxRect.width || !boxRect.height) return;

      const svg = existing ?? document.createElementNS(SVG_NS, 'svg');
      if (!existing) {
        svg.setAttribute('class', 'security-geofence__leaders');
        svg.setAttribute('aria-hidden', 'true');
        box.appendChild(svg);
      }
      svg.setAttribute('viewBox', `0 0 ${boxRect.width} ${boxRect.height}`);
      while (svg.firstChild) svg.removeChild(svg.firstChild);

      box.querySelectorAll<HTMLElement>('.security-geofence__tag').forEach((tag) => {
        const style = getComputedStyle(tag);
        const anchorX = (parseFloat(style.getPropertyValue('--tag-x')) / 100) * boxRect.width;
        const anchorY = (parseFloat(style.getPropertyValue('--tag-y')) / 100) * boxRect.height;
        if (!Number.isFinite(anchorX) || !Number.isFinite(anchorY)) return;

        const rect = tag.getBoundingClientRect();
        const left = rect.left - boxRect.left;
        const right = rect.right - boxRect.left;
        const top = rect.top - boxRect.top;
        const bottom = rect.bottom - boxRect.top;

        // Leave the label from its nearest side, then turn once onto the anchor.
        let startX = (left + right) / 2;
        let startY = bottom;
        if (anchorX > right) {
          startX = right;
          startY = (top + bottom) / 2;
        } else if (anchorX < left) {
          startX = left;
          startY = (top + bottom) / 2;
        } else if (anchorY < top) {
          // Anchor sits above the label: leave from the top edge instead.
          startY = top;
        }

        const path = document.createElementNS(SVG_NS, 'path');
        path.setAttribute('d', `M ${startX} ${startY} H ${anchorX} V ${anchorY}`);
        svg.appendChild(path);

        const dot = document.createElementNS(SVG_NS, 'circle');
        dot.setAttribute('cx', String(anchorX));
        dot.setAttribute('cy', String(anchorY));
        dot.setAttribute('r', '3.5');
        svg.appendChild(dot);
      });
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    schedule();
    window.addEventListener('resize', schedule);
    mobile.addEventListener('change', schedule);

    const box = document.querySelector('.security-geofence');
    // Layer switches swap the anchor variables and language switches rewrite the
    // label text, so both attribute and text mutations must redraw the leaders.
    const mutations = new MutationObserver(schedule);
    if (box) {
      mutations.observe(box, { attributes: true, attributeFilter: ['class'], subtree: true, characterData: true, childList: true });
    }
    const sizes = new ResizeObserver(schedule);
    if (box) sizes.observe(box);
    document.fonts?.ready.then(schedule).catch(() => {});

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', schedule);
      mobile.removeEventListener('change', schedule);
      mutations.disconnect();
      sizes.disconnect();
      document.querySelector('.security-geofence__leaders')?.remove();
    };
  }, []);

  return null;
}
