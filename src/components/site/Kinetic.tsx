import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

function useInView<T extends HTMLElement>(once = true) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            if (once) io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once]);
  return { ref, inView };
}

/**
 * Display-type reveal: each line clips upward into view with a small stagger.
 * Opacity + translate only — no bounce, no rotation. Honours reduced motion.
 */
export function Kinetic({
  text,
  className,
  lineClassName,
  as: Tag = "span",
  delay = 0,
  stagger = 90,
}: {
  text: string | string[];
  className?: string;
  lineClassName?: string;
  as?: "h1" | "h2" | "h3" | "span" | "p";
  delay?: number;
  stagger?: number;
}) {
  const lines = Array.isArray(text) ? text : [text];
  const reduced = useReducedMotion();
  const { ref, inView } = useInView<HTMLSpanElement>();
  const shown = reduced || inView;

  return (
    // @ts-expect-error polymorphic tag
    <Tag ref={ref} className={cn("block", className)}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className={cn("block overflow-hidden", lineClassName)}>
          <span
            style={{ transitionDelay: reduced ? "0ms" : `${delay + i * stagger}ms` }}
            className={cn(
              "block will-change-transform",
              reduced
                ? ""
                : "transition-[transform,opacity,letter-spacing] duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
              shown
                ? "translate-y-0 opacity-100"
                : "translate-y-[110%] opacity-0 [letter-spacing:0.06em]",
            )}
          >
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Very subtle scroll-linked horizontal drift for oversized display words.
 * Disabled entirely under reduced motion.
 */
export function ScrollShift({
  children,
  amount = 60,
  className,
}: {
  children: ReactNode;
  amount?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // -1 → 1 as the element crosses the viewport
      const p = (r.top + r.height / 2 - vh / 2) / vh;
      setOffset(Math.max(-1, Math.min(1, p)) * amount);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [amount, reduced]);

  return (
    <div
      ref={ref}
      className={cn("will-change-transform", className)}
      style={reduced ? undefined : { transform: `translate3d(${offset}px,0,0)` }}
    >
      {children}
    </div>
  );
}
