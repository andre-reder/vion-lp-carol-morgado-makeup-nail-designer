import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Calendar, Sparkles, Star } from "lucide-react";

const PHONE = "12988232353";

const LOOKS = [
  { name: "Natural", tone: "#E8D5C4", ring: "#C9A87C" },
  { name: "Editorial", tone: "#A8536A", ring: "#7E3A4E" },
  { name: "Glam", tone: "#6B4A2B", ring: "#4A3220" },
  { name: "Nupcial", tone: "#F0E2D6", ring: "#D8BFA8" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[calc(100svh-5.25rem)] items-center overflow-hidden bg-[#F6F1EC] pt-4 pb-10 sm:pt-6 sm:pb-16"
    >
      {/* Ambient decor */}
      <motion.div
        className="pointer-events-none absolute -top-32 -right-24 h-[460px] w-[460px] rounded-full bg-[#A8536A]/12 blur-[120px] sm:h-[600px] sm:w-[600px]"
      />
      <motion.div
        className="pointer-events-none absolute -bottom-40 -left-32 h-[420px] w-[420px] rounded-full bg-[#B89968]/14 blur-[120px]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(168,83,106,0.08),transparent_55%)]" />

      <div className="container-x relative z-10 grid w-full items-center gap-8 md:grid-cols-[1.08fr_0.92fr] md:gap-12 lg:gap-16">
        {/* Text */}
        <motion.div
          style={{ y: reduce ? 0 : textY, opacity }}
          className="max-w-xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-full border border-[#A8536A]/25 bg-white/60 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A8536A] backdrop-blur-sm"
          >
            <Sparkles size={13} className="text-[#A8536A]" />
            Atelier de beleza · São José dos Campos
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.08 }}
            className="mt-5 text-[2.25rem] leading-[1.02] text-[#2B1E1A] sm:text-5xl lg:text-[3.75rem]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
          >
            Beleza não se aplica.
            <br />
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#A8536A] via-[#C77E91] to-[#A8536A] bg-clip-text text-transparent">
                Desenha-se.
              </span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
                className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-[#A8536A] to-transparent"
              />
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.18 }}
            className="mt-5 max-w-md text-[15px] leading-relaxed text-[#6E5A52] sm:text-lg"
          >
            Maquiagem e nail design com assinatura autoral — pensados para o
            seu rosto, seu tom e a história que você quer contar. Do natural
            discreto ao nupcial memorável, cada detalhe é estudado para você.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.28 }}
            className="mt-7 flex flex-row flex-wrap items-center gap-3"
          >
            <a
              href="#contato"
              className="group inline-flex items-center gap-2 rounded-full bg-[#A8536A] px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#A8536A]/30 transition-all hover:scale-[1.03] hover:bg-[#C77E91]"
            >
              <Calendar size={17} />
              Agendar meu horário
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#2B1E1A]/30 bg-white/50 px-6 py-3.5 text-sm font-semibold text-[#2B1E1A] backdrop-blur-sm transition-all hover:border-[#A8536A]/60 hover:bg-white"
            >
              Ver serviços
            </a>
          </motion.div>

          {/* Look Palette — assinatura */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
            className="mt-8"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#6E5A52]">
              Looks que desenho
            </p>
            <div className="mt-3 flex items-center gap-3">
              {LOOKS.map((look, i) => (
                <button
                  key={look.name}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                  className="group relative flex flex-col items-center"
                  aria-label={`Look ${look.name}`}
                >
                  <span
                    className="h-9 w-9 rounded-full shadow-md ring-2 ring-white transition-transform duration-300 group-hover:scale-110 group-hover:ring-[#B89968]"
                    style={{ backgroundColor: look.tone, boxShadow: `0 4px 14px ${look.ring}55` }}
                  />
                  <span
                    className={`mt-2 text-[10px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                      hovered === i ? "text-[#A8536A]" : "text-[#6E5A52]"
                    }`}
                  >
                    {look.name}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-7 hidden items-center gap-3 sm:flex"
          >
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  size={15}
                  className="fill-[#B89968] text-[#B89968]"
                />
              ))}
            </div>
            <span className="text-xs text-[#6E5A52]">
              Beleza autoral · atendimento com hora marcada em SJC
            </span>
          </motion.div>
        </motion.div>

        {/* Visual — atelier image in portrait frame */}
        <motion.div
          style={{ y: reduce ? 0 : imgY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
          className="relative flex max-h-[35vh] w-full max-w-[440px] items-center justify-center justify-self-center md:max-h-[62vh]"
        >
          <AtelierFrame />
        </motion.div>
      </div>
    </section>
  );
}

function AtelierFrame() {
  return (
    <div className="relative aspect-[3/4] w-full max-w-[440px]">
      {/* Decorative offset frame */}
      <div className="absolute -inset-3 rounded-[28px] border border-[#A8536A]/20" />
      <div className="absolute -inset-1.5 rounded-[26px] bg-gradient-to-br from-[#A8536A]/15 to-[#B89968]/15" />

      {/* Image */}
      <div className="relative h-full w-full overflow-hidden rounded-[24px] shadow-2xl shadow-[#2B1E1A]/20 ring-1 ring-white/40">
        <img
          src="https://images.pexels.com/photos/27165065/pexels-photo-27165065.jpeg?auto=compress&cs=tinysrgb&h=900&w=700"
          alt="Interior do atelier de beleza com mobília moderna e plantas verdes"
          loading="eager"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1E1A]/45 via-transparent to-transparent" />

        {/* Floating caption */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3"
        >
          <div className="rounded-2xl border border-white/20 bg-[#2B1E1A]/70 px-4 py-3 backdrop-blur-md">
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#B89968]">
              O atelier
            </p>
            <p className="mt-1 text-sm font-medium text-white">
              Um espaço pensado para você respirar
            </p>
          </div>
        </motion.div>
      </div>

      {/* Floating palette chip */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: -6 }}
        transition={{ delay: 1, duration: 0.6, ease: "easeOut" }}
        className="absolute -left-6 top-8 hidden rounded-2xl border border-white/50 bg-white/90 p-3 shadow-xl backdrop-blur-md sm:block"
      >
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#A8536A]">
          Palette
        </p>
        <div className="mt-2 flex gap-1.5">
          {["#E8D5C4", "#A8536A", "#B89968", "#6B4A2B"].map((c) => (
            <span
              key={c}
              className="h-5 w-5 rounded-full ring-1 ring-white shadow-sm"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
