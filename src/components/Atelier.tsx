import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Leaf, Sun, Coffee, Sparkles } from "lucide-react";

const ATMOSPHERE = [
  {
    icon: Sun,
    title: "Luz natural",
    desc: "Janelas amplas que deixam a luz do dia entrar — essencial para uma make impecável e fiel ao ambiente onde você vai aparecer.",
  },
  {
    icon: Leaf,
    title: "Ambiente acolhedor",
    desc: "Plantas, tons quentes e uma atmosfera calma. Um espaço para desacelerar, conversar e se sentir em casa.",
  },
  {
    icon: Coffee,
    title: "Sem pressa",
    desc: "Atendimento com hora marcada e exclusivo. Você é a única cliente no momento — sem fila, sem correria, com toda a atenção em você.",
  },
];

export default function Atelier() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const decoY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
      ref={ref}
      id="atelier"
      className="grain relative overflow-hidden bg-[#241814] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -top-20 left-1/4 h-[360px] w-[360px] rounded-full bg-[#A8536A]/12 blur-[120px]" />

      <div className="container-x relative z-10">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative order-1 md:order-2"
          >
            <motion.div
              style={{ y: reduce ? 0 : decoY }}
              className="pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full border border-[#B89968]/30 sm:-right-6 sm:-top-6 sm:h-32 sm:w-32"
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] shadow-2xl shadow-black/40 ring-1 ring-white/10">
              <motion.img
                style={{ y: reduce ? 0 : imgY, scale: reduce ? 1 : 1.12 }}
                src="https://images.pexels.com/photos/27165065/pexels-photo-27165065.jpeg?auto=compress&cs=tinysrgb&h=900&w=720"
                alt="Interior do atelier com mobília moderna, luz natural e plantas verdes"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241814]/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rounded-xl border border-white/15 bg-[#241814]/70 px-4 py-2.5 backdrop-blur-md">
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#B89968]">
                  O atelier · São José dos Campos
                </p>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <div className="order-2 md:order-1">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 text-[#B89968]"
            >
              <Leaf size={16} />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
                O espaço
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-5 text-4xl leading-[1.08] text-white sm:text-5xl"
              style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
            >
              Um atelier para você
              <span className="block bg-gradient-to-r from-[#C77E91] to-[#B89968] bg-clip-text text-transparent">
                respirar
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-5 max-w-md text-[15px] leading-relaxed text-white/70"
            >
              Mais do que um espaço de trabalho, o atelier é um lugar para
              desacelerar. Luz natural que valoriza cada tom, plantas que
              trazem vida e um ambiente pensado para que a sua sessão seja
              também um momento de cuidado com você.
            </motion.p>

            <div className="mt-9 flex flex-col gap-5">
              {ATMOSPHERE.map((a, i) => {
                const Icon = a.icon;
                return (
                  <motion.div
                    key={a.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="flex gap-4"
                  >
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-[#A8536A]/15 text-[#C77E91] ring-1 ring-[#A8536A]/20">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3
                        className="text-base text-white"
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                        }}
                      >
                        {a.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-white/65">
                        {a.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Photo credit — irmão do grid */}
        <div className="mt-16 flex items-center justify-center gap-2 text-center">
          <Sparkles size={13} className="text-[#B89968]" />
          <p className="text-[11px] text-white/60">
            Fotografia de Wilcle Nunes · Pexels
          </p>
        </div>
      </div>
    </section>
  );
}
