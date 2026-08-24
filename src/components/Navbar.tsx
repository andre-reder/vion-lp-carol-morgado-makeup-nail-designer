import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, X, Phone, Calendar } from "lucide-react";

const LINKS = [
  { label: "Manifesto", href: "#manifesto" },
  { label: "Serviços", href: "#servicos" },
  { label: "Processo", href: "#processo" },
  { label: "Atelier", href: "#atelier" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Contato", href: "#contato" },
];

const PHONE = "12988232353";
const PHONE_FMT = "(12) 98823-2353";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [isDesktop, setIsDesktop] = useState(false);
  const [isSm, setIsSm] = useState(false);
  const { scrollY } = useScroll();
  const bg = useTransform(
    scrollY,
    [0, 80],
    ["rgba(43,30,26,0.82)", "rgba(43,30,26,0.95)"]
  );
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 0.18]);

  useEffect(() => {
    const mqLg = window.matchMedia("(min-width: 1024px)");
    const mqSm = window.matchMedia("(min-width: 640px)");
    const update = () => {
      setIsDesktop(mqLg.matches);
      setIsSm(mqSm.matches);
    };
    update();
    mqLg.addEventListener("change", update);
    mqSm.addEventListener("change", update);
    return () => {
      mqLg.removeEventListener("change", update);
      mqSm.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        style={{ backgroundColor: bg }}
        className="sticky top-0 z-50 border-b border-white/0 backdrop-blur-md"
      >
        <motion.div
          style={{ opacity: borderOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#B89968]/40"
        />
        <div className="container-x flex h-16 items-center justify-between gap-4 sm:h-20">
          {/* Logo */}
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-2.5 text-white"
            aria-label="Carol Morgado — início"
          >
            <span className="relative flex h-9 w-9 flex-none items-center justify-center rounded-full bg-gradient-to-br from-[#C77E91] to-[#A8536A] shadow-lg shadow-[#A8536A]/30">
              <span className="h-3 w-3 rounded-full bg-[#B89968] ring-2 ring-white/30" />
            </span>
            <span className="flex w-max shrink-0 flex-col leading-none">
              <span
                className="whitespace-nowrap text-base font-semibold tracking-tight sm:text-lg"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Carol Morgado
              </span>
              <span className="mt-0.5 whitespace-nowrap text-[11px] uppercase tracking-[0.22em] text-white/70">
                Makeup & Nail Designer
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          {isDesktop && (
            <nav
              data-nav-desktop
              className="flex items-center gap-1"
            >
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="group relative px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
                >
                  {l.label}
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-[#B89968] transition-transform duration-300 ${
                      active === l.href
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              ))}
            </nav>
          )}

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            {isSm && (
              <a
                href={`tel:+55${PHONE}`}
                data-nav-phone
                className="flex items-center gap-2 rounded-full border-2 border-white/40 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:shadow-lg"
              >
                <Phone size={15} />
                {PHONE_FMT}
              </a>
            )}
            {isSm && (
              <a
                href="#contato"
                data-nav-cta
                className="flex items-center gap-2 rounded-full bg-[#A8536A] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#A8536A]/30 transition-all hover:scale-[1.03] hover:bg-[#C77E91]"
              >
                <Calendar size={15} />
                Agendar
              </a>
            )}
            {!isDesktop && (
              <button
                onClick={() => setOpen(true)}
                aria-label="Abrir menu"
                data-nav-menu
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <Menu size={18} />
              </button>
            )}
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[90] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-[#1E1410]/85 backdrop-blur-md"
              onClick={() => setOpen(false)}
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 32 }}
              className="absolute right-0 top-0 flex h-full w-[82%] max-w-[360px] flex-col bg-[#2B1E1A] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-lg font-semibold text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Menu
                </span>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Fechar menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/30 text-white transition-colors hover:bg-white/10"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="mt-8 flex flex-col gap-1">
                {LINKS.map((l, i) => (
                  <motion.a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                    className="border-b border-white/10 py-4 text-2xl text-white/90 transition-colors hover:text-[#C77E91]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {l.label}
                  </motion.a>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-3 pt-6">
                <a
                  href={`tel:+55${PHONE}`}
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-white/40 bg-white/10 py-3 text-base font-semibold text-white"
                >
                  <Phone size={17} />
                  {PHONE_FMT}
                </a>
                <a
                  href="#contato"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#A8536A] py-3.5 text-center text-base font-semibold text-white shadow-lg"
                >
                  <Calendar size={17} />
                  Agendar horário
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
