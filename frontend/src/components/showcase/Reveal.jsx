import { useEffect, useRef } from "react";

/**
 * Reveal — buttery smooth scroll-triggered fade-in + slide-up wrapper.
 * Pairs with the global `.reveal` / `.reveal-visible` classes in index.css.
 *
 * @param {number} delay  Stagger delay in ms (applied as transition-delay)
 * @param {string} y      Optional tailwind translate override is unnecessary —
 *                        the base .reveal class handles the slide-up distance.
 */
const Reveal = ({ children, delay = 0, className = "", as: Tag = "div" }) => {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("reveal-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(node);
    return () => observer.unobserve(node);
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
