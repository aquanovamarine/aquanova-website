"use client";

import { useEffect, useState } from "react";

// A section becomes the current one when its top passes this far below the top of the window.
// It must be larger than the sections' scroll margin, so a clicked section counts as reached.
const READING_LINE = 240;

/** Index of the page section being read, updated as the window scrolls. */
export function useActiveSection(sections: readonly { id: string }[]) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      let current = 0;
      sections.forEach(({ id }, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= READING_LINE) current = i;
      });
      setActive(current);
    };
    // At most one measurement per painted frame, however fast the scroll events arrive.
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [sections]);

  return active;
}
