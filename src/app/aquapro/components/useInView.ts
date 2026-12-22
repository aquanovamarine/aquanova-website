import { useEffect, useState, type RefObject } from "react";

/** Becomes true, and stays true, once this much of the element (0 to 1) has been on screen. */
export function useInView(ref: RefObject<HTMLElement | null>, threshold: number) {
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    if (seen || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setSeen(true);
      },
      { threshold },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, seen, threshold]);

  return seen;
}
