import { motion } from "framer-motion";
import { User, Palette, ShieldCheck, Gem } from "lucide-react";

const DIFFS = [
  {
    icon: User,
    title: "Uma cliente por vez",
    desc: "Atendimento exclusivo e com hora marcada. Enquanto você está no atelier, toda a atenção é sua — sem fila, sem interrupções, sem sensação de estar sendo apressada.",
  },
  {
    icon: Palette,
    title: "Make desenhada para você",
    desc: "Nada de receita pronta. Estudo seu formato facial, subtom de pele e referências para criar uma produção que valoriza o que você já tem — e combina com a sua personalidade.",
  },
  {
    icon: ShieldCheck,
    title: "Produtos profissionais",
    desc: "Maquiagem de alta fixação e nail design com materiais de qualidade. O resultado dura o evento inteiro e mantém a integridade da sua pele e das suas unhas.",
  },
  {
    icon: Gem,
    title: "Nail art autoral",
    desc: "Unhas que ninguém mais terá. Desenho personalizado a partir de uma conversa sobre seu estilo — da francesa moderna a composições com pedrarias e gradientes exclusivos.",
  },
];

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const cell = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative overflow-hidden bg-[#F6F1EC] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#A8536A]/25 to-transparent" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-[320px] w-[320px] rounded-full bg-[#B89968]/10 blur-[120px]" />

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
            <Gem size={16} />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
              Por que escolher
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
            O que torna cada sessão
            <span className="bg-gradient-to-r from-[#A8536A] to-[#C77E91] bg-clip-text text-transparent">
              {" "}
              única
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 w-full text-[15px] leading-relaxed text-[#6E5A52]"
          >
            Pequenos cuidados que fazem toda a diferença entre um serviço
            qualquer e uma experiência de beleza que você vai lembrar.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2"
        >
          {DIFFS.map((d) => {
            const Icon = d.icon;
            return (
              <motion.div
                key={d.title}
                variants={cell}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group flex gap-5 rounded-2xl border border-[#E8DDD3] bg-white p-7 shadow-[0_1px_2px_rgba(43,30,26,0.04),0_12px_30px_rgba(43,30,26,0.06)] transition-shadow duration-300 hover:shadow-[0_2px_6px_rgba(43,30,26,0.06),0_24px_50px_rgba(168,83,106,0.12)] sm:p-8"
              >
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-[#A8536A]/12 to-[#B89968]/12 text-[#A8536A] ring-1 ring-[#A8536A]/15 transition-colors duration-300 group-hover:from-[#A8536A] group-hover:to-[#7E3A4E] group-hover:text-white group-hover:ring-[#A8536A]">
                  <Icon size={22} />
                </span>
                <div>
                  <h3
                    className="text-lg text-[#2B1E1A] sm:text-xl"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontWeight: 600,
                    }}
                  >
                    {d.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#6E5A52]">
                    {d.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
