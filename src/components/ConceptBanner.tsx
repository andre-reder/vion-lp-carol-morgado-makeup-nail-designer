import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export default function ConceptBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const dismissed = sessionStorage.getItem("lm_concept_dismissed");
      if (!dismissed) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  function close() {
    setOpen(false);
    try {
      sessionStorage.setItem("lm_concept_dismissed", "1");
    } catch {
      /* ignore */
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-4 right-4 z-[60] flex max-w-[320px] items-start gap-3 rounded-xl border border-white/10 bg-[#2B1E1A] p-4 text-[#F6F1EC] shadow-2xl backdrop-blur-sm"
          role="note"
        >
          <div className="mt-0.5 h-2 w-2 flex-none rounded-full bg-[#B89968]" />
          <p className="text-[11px] leading-relaxed text-[#F6F1EC]/85">
            Proposta conceitual não oficial. Conteúdo e dados podem ser
            fictícios e devem ser confirmados antes da publicação.
          </p>
          <button
            onClick={close}
            aria-label="Fechar aviso"
            className="-mr-1 -mt-1 flex-none rounded-md p-1 text-[#F6F1EC]/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X size={14} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
