import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export default function Cursor() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);

    function move(e: MouseEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as HTMLElement;
      const interactive = !!el.closest(
        'a, button, [role="button"], input, textarea, [data-cursor="hover"]'
      );
      setHovering(interactive);
    }
    function onDown() {
      setDown(true);
    }
    function onUp() {
      setDown(false);
    }
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[80] hidden md:block"
    >
      <motion.div
        className="rounded-full"
        style={{ x: "-50%", y: "-50%" }}
        animate={{
          width: hovering ? 46 : 13,
          height: hovering ? 46 : 13,
          backgroundColor: hovering
            ? "rgba(168,83,106,0.16)"
            : "rgba(168,83,106,0.9)",
          border: hovering
            ? "1.5px solid rgba(168,83,106,0.65)"
            : "1.5px solid rgba(168,83,106,0)",
          scale: down ? 0.8 : 1,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      />
    </motion.div>
  );
}
