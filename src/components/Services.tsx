import { motion } from "framer-motion";
import {
  Sparkles,
  Heart,
  Camera,
  Brush,
  Layers,
  Eye,
  ArrowUpRight,
} from "lucide-react";

const SERVICES = [
  {
    icon: Sparkles,
    title: "Maquiagem Social",
    tag: "Eventos · Jantar · Dia a dia",
    desc: "Make pensada para o momento — do discreto para o trabalho ao sofisticado para um evento. Estudo o seu tom de pele, formato de rosto e o dress code para criar uma produção que dure a noite toda e te faça sentir confiante.",
  },
  {
    icon: Heart,
    title: "Maquiagem Nupcial",
    tag: "Ensaio + dia da noiva",
    desc: "O dia mais fotografado da sua vida merece um desenho à altura. Começamos com um ensaio prévio para testar looks, definir a paleta e garantir que a make fique impecável da cerimônia à festa — resistente, luminosa e atemporal.",
  },
  {
    icon: Camera,
    title: "Maquiagem Editorial",
    tag: "Ensaios · Produções · Portfólio",
    desc: "Para ensaios fotográficos, campanhas e produções autorais. Trabalho com paletas ousadas, texturas e contrastes que conversam com a direção de arte de cada projeto — do clean ao conceitual.",
  },
  {
    icon: Brush,
    title: "Nail Design Autoral",
    tag: "Gel · Nail art · Personalizado",
    desc: "Unhas em gel com acabamento impecável e nail art desenhada para você. Da francesa moderna a composições com pedrarias, gradientes e formas — cada par é uma peça única, pensada para combinar com seu estilo e rotina.",
  },
  {
    icon: Layers,
    title: "Combo Maquiagem + Cabelo",
    tag: "Produção completa",
    desc: "Para quem quer sair pronta do atelier. Maquiagem e cabelo em uma só sessão, com harmonia entre os dois — para casamentos, formaturas, bailes e eventos onde cada detalhe precisa estar alinhado.",
  },
  {
    icon: Eye,
    title: "Consultoria de Beleza",
    tag: "Estudo de rosto · Paleta pessoal",
    desc: "Uma sessão para entender o que valoriza o seu rosto: paleta de cores que combina com seu subtom, formatos de make para seu formato facial e dicas de produtos. Você sai com um guia pessoal de beleza.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Services() {
  return (
    <section
      id="servicos"
      className="relative overflow-hidden bg-[#F6F1EC] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#A8536A]/25 to-transparent" />
      <div className="pointer-events-none absolute -top-20 right-0 h-[300px] w-[300px] rounded-full bg-[#A8536A]/8 blur-[110px]" />

      <div className="container-x relative z-10">
        {/* Header */}
        <div className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-end md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 text-[#A8536A]">
              <Brush size={16} />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
                O que desenho
              </span>
            </div>
            <h2
              className="mt-5 text-4xl leading-[1.05] text-[#2B1E1A] sm:text-5xl lg:text-[3.25rem]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
            >
              Serviços com
              <br />
              <span className="bg-gradient-to-r from-[#A8536A] to-[#C77E91] bg-clip-text text-transparent">
                assinatura
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="max-w-xl text-[15px] leading-relaxed text-[#6E5A52] md:text-base"
          >
            Cada serviço nasce de uma conversa. Antes do primeiro traço, eu
            entendo o seu momento, a ocasião e o que te faz sentir bonita. Só
            então desenho a produção — porque beleza de verdade é a que parece
            feita para você, nunca decorada.
          </motion.p>
        </div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative flex h-full flex-col rounded-2xl border border-[#E8DDD3] bg-white p-7 shadow-[0_1px_2px_rgba(43,30,26,0.04),0_12px_30px_rgba(43,30,26,0.06)] transition-shadow duration-300 hover:border-[#A8536A]/40 hover:shadow-[0_2px_6px_rgba(43,30,26,0.06),0_28px_60px_rgba(168,83,106,0.14)]"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-xl bg-gradient-to-br from-[#A8536A]/12 to-[#B89968]/12 text-[#A8536A] ring-1 ring-[#A8536A]/15 transition-colors duration-300 group-hover:from-[#A8536A] group-hover:to-[#7E3A4E] group-hover:text-white group-hover:ring-[#A8536A]">
                    <Icon size={22} />
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="text-[#A8536A]/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A8536A]"
                  />
                </div>

                <h3
                  className="mt-5 text-xl text-[#2B1E1A]"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
                >
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[#6E5A52]">
                  {s.desc}
                </p>
                <span className="mt-6 self-start rounded-full bg-[#F6F1EC] px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#A8536A]">
                  {s.tag}
                </span>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto mt-16 max-w-2xl w-full px-4 text-center text-[13px] leading-relaxed text-[#6E5A52]"
        >
          Não encontrou exatamente o que procura? Cada produção pode ser
          combinada e personalizada — me conta o seu momento e desenhamos juntos
          o que faz sentido.
        </motion.p>
      </div>
    </section>
  );
}
