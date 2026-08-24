import { Phone, MapPin, Globe, ArrowUp, Heart } from "lucide-react";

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
const FACEBOOK = "https://www.facebook.com/1860208420890729";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#1E1410] py-14">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[300px] w-[500px] -translate-x-1/2 rounded-full bg-[#A8536A]/8 blur-[120px]" />

      <div className="container-x relative z-10">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr] md:gap-12">
          {/* Brand */}
          <div>
            <a
              href="#top"
              className="flex items-center gap-2.5 text-white"
              aria-label="Carol Morgado — início"
            >
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-gradient-to-br from-[#C77E91] to-[#A8536A] shadow-lg shadow-[#A8536A]/30">
                <span className="h-3 w-3 rounded-full bg-[#B89968] ring-2 ring-white/30" />
              </span>
              <span className="flex flex-col leading-none">
                <span
                  className="text-base font-semibold tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Carol Morgado
                </span>
                <span className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-white/60">
                  Makeup & Nail Designer
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-white/55">
              Beleza com assinatura autoral em São José dos Campos. Maquiagem e
              nail design desenhados para o seu rosto e a sua história.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B89968]">
              Navegação
            </p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-[14px] text-white/70 transition-colors hover:text-[#C77E91]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#B89968]">
              Contato
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={`tel:+55${PHONE}`}
                  className="group flex items-center gap-3 text-[14px] text-white/70 transition-colors hover:text-white"
                >
                  <Phone
                    size={15}
                    className="text-[#A8536A] transition-transform group-hover:scale-110"
                  />
                  {PHONE_FMT}
                </a>
              </li>
              <li className="flex items-center gap-3 text-[14px] text-white/70">
                <MapPin size={15} className="text-[#A8536A]" />
                São José dos Campos · SP
              </li>
              <li>
                <a
                  href={FACEBOOK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[14px] text-white/70 transition-colors hover:text-white"
                >
                  <Globe
                    size={15}
                    className="text-[#A8536A] transition-transform group-hover:scale-110"
                  />
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-[12px] text-white/60">
            © {new Date().getFullYear()} Carol Morgado Makeup & Nail Designer.
            Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[12px] text-white/60">
              Feito com <Heart size={12} className="text-[#A8536A]" /> em SJC
            </span>
            <a
              href="#top"
              className="group flex items-center gap-1.5 text-[12px] font-medium text-white/70 transition-colors hover:text-[#C77E91]"
            >
              Voltar ao topo
              <ArrowUp
                size={13}
                className="transition-transform group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
