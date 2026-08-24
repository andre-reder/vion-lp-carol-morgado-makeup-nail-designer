import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  MapPin,
  Globe,
  Calendar,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const PHONE = "12988232353";
const PHONE_FMT = "(12) 98823-2353";
const WHATSAPP = "https://wa.me/5512988232353";
const FACEBOOK = "https://www.facebook.com/1860208420890729";

export default function Contact() {
  return (
    <section
      id="contato"
      className="grain relative overflow-hidden bg-[#241814] py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[680px] -translate-x-1/2 rounded-full bg-[#A8536A]/18 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-[360px] w-[360px] rounded-full bg-[#B89968]/12 blur-[120px]" />

      <div className="container-x relative z-10">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-2 text-[#B89968]"
          >
            <Sparkles size={16} />
            <span className="text-[11px] font-medium uppercase tracking-[0.28em]">
              Vamos desenhar a sua beleza
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-5 w-full text-4xl leading-[1.05] text-white sm:text-5xl lg:text-[3.5rem]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
          >
            Sua história pode ser
            <span className="block bg-gradient-to-r from-[#C77E91] via-[#B89968] to-[#C77E91] bg-clip-text text-transparent">
              a próxima
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-6 w-full max-w-xl text-[15px] leading-relaxed text-white/70 sm:text-base"
          >
            Me chame para conversar sobre o seu momento. Seja um casamento, um
            evento, um ensaio ou um dia de cuidar de você — vamos desenhar
            juntos a produção que combina com a sua história.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-row flex-wrap items-center justify-center gap-3"
          >
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-[#A8536A] px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-[#A8536A]/30 transition-all hover:scale-[1.03] hover:bg-[#C77E91]"
            >
              <MessageCircle size={18} />
              Chamar no WhatsApp
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href={`tel:+55${PHONE}`}
              aria-label={`Telefone ${PHONE_FMT}`}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#B89968] bg-[#B89968]/40 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#B89968] hover:bg-[#B89968]/55"
            >
              <Phone size={17} />
              {PHONE_FMT}
            </a>
          </motion.div>
        </div>

        {/* Contact cards */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1, delayChildren: 0.4 } },
          }}
          className="mx-auto mt-16 grid max-w-3xl gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {[
            {
              icon: Phone,
              label: "Telefone",
              value: PHONE_FMT,
              href: `tel:+55${PHONE}`,
            },
            {
              icon: MapPin,
              label: "Onde estou",
              value: "São José dos Campos · SP",
              href: null,
            },
            {
              icon: Globe,
              label: "Facebook",
              value: "Carol Morgado",
              href: FACEBOOK,
            },
          ].map((c) => {
            const Icon = c.icon;
            const inner = (
              <>
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-[#A8536A]/15 text-[#C77E91] ring-1 ring-[#A8536A]/20 transition-colors duration-300 group-hover:bg-[#A8536A] group-hover:text-white group-hover:ring-[#A8536A]">
                  <Icon size={20} />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#B89968]">
                    {c.label}
                  </p>
                  <p className="mt-1 text-[15px] font-medium leading-snug text-white break-words">
                    {c.value}
                  </p>
                </div>
              </>
            );
            const cls =
              "group flex items-center gap-4 rounded-2xl border border-[#B89968]/30 bg-white/[0.06] p-5 backdrop-blur-sm transition-all duration-300 hover:border-[#C77E91]/60 hover:bg-white/[0.09]";
            return (
              <motion.div
                key={c.label}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  show: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, ease: "easeOut" },
                  },
                }}
              >
                {c.href ? (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={cls}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Final note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-12 flex max-w-md items-center justify-center gap-3 text-center"
        >
          <Calendar size={15} className="flex-none text-[#B89968]" />
          <p className="text-[13px] leading-relaxed text-white/60">
            Atendimento com hora marcada, de segunda a sábado. Vamos encontrar
            o melhor horário para você.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
