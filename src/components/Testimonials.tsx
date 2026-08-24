import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Mariana Lopes",
    context: "Maquiagem nupcial",
    stars: 5,
    text: "Foi a make mais elogiada da minha vida. A Carol fez um ensaio antes, entendeu exatamente o que eu queria e no dia eu me senti linda do começo ao fim da festa. Durou a noite toda, sem retocar.",
  },
  {
    name: "Patrícia Andrade",
    context: "Nail design autoral",
    stars: 5,
    text: "Minhas unhas viraram peça de coleção. A Carol desenha algo único a cada visita, combina com meu estilo e duram semanas impecáveis. Já não consigo ir em outro lugar.",
  },
  {
    name: "Juliana Castro",
    context: "Maquiagem social",
    stars: 4,
    text: "Atendimento caprichado e ambiente super acolhedor. Saí pronta para o evento me sentindo confiante. A make valorizou meu rosto sem parecer carregada — exatamente o que eu pedi.",
  },
  {
    name: "Fernanda Reis",
    context: "Combo para formatura",
    stars: 5,
    text: "Make e cabelo em uma só sessão, com uma harmonia perfeita entre os dois. A Carol tem um olhar editorial que faz toda a diferença. Foi a melhor escolha para a minha formatura.",
  },
  {
    name: "Camila Borges",
    context: "Consultoria de beleza",
    stars: 5,
    text: "Saí da consultoria entendendo o que realmente valoriza o meu rosto. Aprendi sobre paleta, produtos e técnicas. Mudou completamente a forma como me maquio no dia a dia.",
  },
  {
    name: "Renata Almeida",
    context: "Maquiagem editorial",
    stars: 5,
    text: "Trabalhei com a Carol num ensaio fotográfico e a direção de make foi impecável. Ela entende a proposta visual e traduz em texturas e cores que conversam com o projeto.",
  },
];

const grid = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const card = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Testimonials() {
  return (
    <section
      id="avaliacoes"
      className="grain relative overflow-hidden bg-[#2B1E1A] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -top-20 right-1/4 h-[360px] w-[360px] rounded-full bg-[#A8536A]/12 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-[#B89968]/10 blur-[110px]" />

      <div className="container-x relative z-10">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 text-[#B89968]"
          >
            <Quote size={16} />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
              Quem viveu a experiência
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-5 w-full text-4xl leading-[1.08] text-white sm:text-5xl"
            style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
          >
            Histórias de quem
            <span className="bg-gradient-to-r from-[#C77E91] to-[#B89968] bg-clip-text text-transparent">
              {" "}
              sentou na minha cadeira
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-5 w-full text-[14px] leading-relaxed text-white/60"
          >
            Avaliações fictícias, representativas do que clientes do segmento
            costumam relatar.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          variants={grid}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {REVIEWS.map((r) => (
            <motion.figure
              key={r.name}
              variants={card}
              whileHover={{ y: -5 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors duration-300 hover:border-[#C77E91]/30 hover:bg-white/[0.07]"
            >
              <Quote
                size={28}
                className="flex-none text-[#A8536A]/40 transition-colors duration-300 group-hover:text-[#C77E91]/60"
              />
              <div className="mt-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < r.stars
                        ? "fill-[#B89968] text-[#B89968]"
                        : "fill-transparent text-white/20"
                    }
                  />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-[14px] leading-relaxed text-white/80">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <p
                  className="text-base text-white"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
                >
                  {r.name}
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-[#B89968]">
                  {r.context}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
