import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "Como faço para agendar um horário?",
    a: "O agendamento é feito pelo telefone ou WhatsApp. Me conta qual serviço você quer, a data e o horário pretendidos — eu confirmo a disponibilidade e te ajudo a escolher o melhor horário. Para noivas e eventos, vale conversar com antecedência.",
  },
  {
    q: "Atende com hora marcada ou por ordem de chegada?",
    a: "Sempre com hora marcada. O atendimento é exclusivo: uma cliente por vez, sem fila e sem sobreposição. Assim posso dedicar toda a atenção à sua produção, do começo ao fim, sem pressa.",
  },
  {
    q: "Faz maquiagem a domicílio ou para noivas fora do atelier?",
    a: "Para noivas e eventos especiais, é possível combinar o deslocamento até o local da produção, dependendo da agenda e da cidade. Vale me chamar com os detalhes do evento para verificarmos a melhor forma de atender.",
  },
  {
    q: "Com quanto tempo devo agendar para eventos e casamentos?",
    a: "Para casamentos, o ideal é reservar com pelo menos algumas semanas de antecedência — assim conseguimos fazer o ensaio prévio com calma. Para eventos e formaturas, agende com alguns dias de folga para garantir horário.",
  },
  {
    q: "Quais formas de pagamento são aceitas?",
    a: "Aceito pagamento em dinheiro, PIX e cartões. Para pacotes maiores, como o de noivas, podemos combinar um cronograma de pagamento que caiba no seu planejamento.",
  },
  {
    q: "Preciso levar referências de maquiagem?",
    a: "Ajuda muito, mas não é obrigatório. Se você tiver fotos de looks que admira, traga — isso acelera a conversa sobre o que você gosta. Se não tiver, eu te mostro opções e construímos a referência juntas.",
  },
  {
    q: "Quanto tempo dura uma sessão de maquiagem?",
    a: "Depende do serviço. Uma maquiagem social costuma levar entre 45 minutos e 1 hora. Maquiagem de noiva, com ensaio prévio, exige mais tempo no dia. O nail design varia conforme a complexidade do desenho.",
  },
  {
    q: "Tem estacionamento próximo ao atelier?",
    a: "O atelier fica em São José dos Campos, em uma região com facilidade de estacionamento na rua e opções próximas. Na hora de agendar, te passo as melhores instruções de como chegar.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#F6F1EC] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#A8536A]/25 to-transparent" />

      <div className="container-x relative z-10">
        <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14 lg:gap-20">
          {/* Left header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
            className="md:sticky md:top-28 md:self-start"
          >
            <div className="flex items-center gap-2 text-[#A8536A]">
              <HelpCircle size={16} />
              <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
                Dúvidas frequentes
              </span>
            </div>
            <h2
              className="mt-5 text-4xl leading-[1.08] text-[#2B1E1A] sm:text-5xl"
              style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
            >
              Tudo o que você
              <span className="block bg-gradient-to-r from-[#A8536A] to-[#C77E91] bg-clip-text text-transparent">
                talvez queira saber
              </span>
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#6E5A52]">
              Reuni as perguntas que mais recebo. Se a sua não estiver aqui, me
              chame — respondo com prazer.
            </p>
          </motion.div>

          {/* Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col"
          >
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={f.q}
                  className="border-b border-[#E8DDD3] first:border-t"
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-4 py-5 text-left"
                  >
                    <span
                      className="text-[16px] text-[#2B1E1A] transition-colors duration-200 group-hover:text-[#A8536A] sm:text-lg"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 600,
                      }}
                    >
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex h-8 w-8 flex-none items-center justify-center rounded-full transition-colors duration-200 ${
                        isOpen
                          ? "bg-[#A8536A] text-white"
                          : "bg-[#A8536A]/10 text-[#A8536A]"
                      }`}
                    >
                      <Plus size={16} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-6 pr-12 text-[14px] leading-relaxed text-[#6E5A52]">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
