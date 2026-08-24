import { Fragment, useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Brush, Heart } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const MANIFESTO =
  "Acredito que maquiagem não é máscara. É a forma de mostrar quem você já é — só que com a luz certa, o tom certo, o traço na medida do seu rosto. Cada cliente que senta na minha cadeira chega com uma história. Minha função é desenhar uma beleza que combine com ela.";

const WORDS = MANIFESTO.split(" ");

export default function Manifesto() {
  const root = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const el = textRef.current;
    const section = root.current;
    if (!el || !section) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll(".manifesto-word");
      gsap.fromTo(
        words,
        { color: "rgba(255,255,255,0.28)" },
        {
          color: "rgba(255,255,255,0.95)",
          stagger: 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={root}
      id="manifesto"
      className="grain relative overflow-hidden bg-[#2B1E1A] py-24 sm:py-32"
    >
      {/* Ambient */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-[#A8536A]/15 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-[#B89968]/10 blur-[100px]" />

      <div className="container-x relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2 text-[#B89968]"
        >
          <Brush size={16} />
          <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
            Manifesto
          </span>
        </motion.div>

        <h2
          className="mx-auto mt-5 max-w-4xl text-center text-3xl leading-[1.15] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.18]"
          style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
        >
          <span ref={textRef} className="manifesto-text">
            {WORDS.map((w, i) => (
              <Fragment key={i}>
                <span
                  className="manifesto-word"
                  style={{
                    display: "inline-block",
                    color: reduce
                      ? "rgba(255,255,255,0.92)"
                      : "rgba(255,255,255,0.28)",
                  }}
                >
                  {w}
                </span>
                {" "}
              </Fragment>
            ))}
          </span>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mx-auto mt-12 flex max-w-md items-center justify-center gap-3 text-center"
        >
          <Heart size={16} className="flex-none text-[#C77E91]" />
          <p className="text-sm leading-relaxed text-white/70">
            Carol Morgado — maquiadora e nail designer. Beleza com assinatura,
            feita devagar e com atenção a cada detalhe.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
