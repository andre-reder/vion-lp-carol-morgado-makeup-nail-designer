import { motion } from "framer-motion";
import { MessageCircle, Eye, Brush, Sparkles } from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: MessageCircle,
    title: "Conversa & Agendamento",
    desc: "Tudo começa com uma troca. Você me conta sobre a ocasião, referências que admira e o que espera da produção. Combinamos data, horário e o serviço ideal para o seu momento — sem pressa, com atenção.",
  },
  {
    n: "02",
    icon: Eye,
    title: "Consulta & Estudo",
    desc: "No dia, antes de qualquer pincel, eu observo seu rosto: formato, subtom de pele, traços e a luz do ambiente. Para noivas, há um ensaio prévio onde testamos looks e definimos a paleta definitiva.",
  },
  {
    n: "03",
    icon: Brush,
    title: "Desenho & Execução",
    desc: "A produção ganha forma camada por camada — pele, olhos, lábios, acabamento. Cada gesto é intencional. Você acompanha o processo no espelho e ajustamos juntos até estar perfeito para você.",
  },
  {
    n: "04",
    icon: Sparkles,
    title: "O Resultado",
    desc: "Você se vê pronta — luminosa, confiante, com a sua cara. A make está fixada para durar, o nail design alinhado, e a sensação é a de que a beleza foi desenhada para você. É esse o objetivo de tudo.",
  },
];

const line = {
  hidden: { scaleY: 0 },
  show: {
    scaleY: 1,
    transition: { duration: 0.9, ease: "easeOut" },
  },
};
const step = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Process() {
  return (
    <section
      id="processo"
      className="relative overflow-hidden bg-gradient-to-b from-[#F6F1EC] via-[#F3E9E2] to-[#F6F1EC] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#A8536A]/25 to-transparent" />

      <div className="container-x relative z-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 text-[#A8536A]"
          >
            <Sparkles size={16} />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
              Como é a experiência
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-5 w-full text-4xl leading-[1.08] text-[#2B1E1A] sm:text-5xl"
            style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
          >
            Do primeiro olhar ao
            <span className="bg-gradient-to-r from-[#A8536A] to-[#C77E91] bg-clip-text text-transparent">
              {" "}
              espelho final
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 w-full text-[15px] leading-relaxed text-[#6E5A52]"
          >
            Um processo simples e cuidadoso, pensado para que você se sinta
            acolhida em cada etapa — da conversa inicial ao momento de se ver
            pronta.
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* Vertical line */}
          <motion.div
            variants={line}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10% 0px" }}
            className="absolute left-[27px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-[#A8536A]/50 via-[#A8536A]/30 to-transparent sm:left-[31px]"
          />

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ staggerChildren: 0.12 }}
            className="flex flex-col gap-10"
          >
            {STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.n}
                  variants={step}
                  className="relative flex gap-5 sm:gap-6"
                >
                  {/* Node */}
                  <div className="relative z-10 flex flex-none items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#A8536A]/25 bg-white text-[#A8536A] shadow-md sm:h-16 sm:w-16">
                      <Icon size={22} />
                    </span>
                  </div>
                  {/* Content */}
                  <div className="flex-1 pt-1.5 sm:pt-2.5">
                    <div className="flex items-baseline gap-3">
                      <span
                        className="text-sm font-semibold text-[#B89968]"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {s.n}
                      </span>
                      <h3
                        className="text-xl text-[#2B1E1A] sm:text-2xl"
                        style={{
                          fontFamily: "var(--font-display)",
                          fontWeight: 600,
                        }}
                      >
                        {s.title}
                      </h3>
                    </div>
                    <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-[#6E5A52] sm:text-[15px]">
                      {s.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
