import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#hero", label: "Портфолио" },
  { href: "#skills", label: "Услуги" },
  { href: "#projects", label: "Проекты" },
  { href: "#experience", label: "Обо мне" },
  { href: "#footer", label: "Контакты" },
];

function handleNavClick(e, href) {
  e.preventDefault();
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

const HEADER_TRANSITION = { duration: 0.3, ease: [0.32, 0.72, 0, 1] };

export default function Header({ isModalOpen = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-50"
      initial={false}
      animate={{ y: isModalOpen ? "-100%" : 0 }}
      transition={HEADER_TRANSITION}
    >
      <header className="border-b border-white/5 bg-[#0f0f14]/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-5 md:px-8">
        {/* Логотип */}
        <a
          href="#hero"
          onClick={(e) => {
            handleNavClick(e, "#hero");
            setMobileOpen(false);
          }}
          className="group flex items-center gap-2"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4f46e5] text-sm font-bold text-white transition group-hover:bg-[#4338ca]">
            FD
          </span>
          <span className="text-lg font-semibold tracking-tight text-white">
            Портфолио
          </span>
        </a>

        {/* Десктоп: ссылки */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                onClick={(e) => handleNavClick(e, href)}
                className="relative rounded-lg px-4 py-2 text-sm text-slate-300 transition hover:text-white"
              >
                <span className="relative z-10">{label}</span>
                <span className="absolute inset-0 rounded-lg bg-white/5 opacity-0 transition opacity hover:opacity-100" />
              </a>
            </li>
          ))}
        </ul>

        {/* Кнопка меню (мобилка) */}
        <button
          type="button"
          aria-label="Открыть меню"
          className="rounded-xl p-2.5 text-slate-400 transition hover:bg-white/10 hover:text-white md:hidden"
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Мобильное меню: выезжающая панель */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-[min(320px,85vw)] border-l border-white/10 bg-[#0f0f14]/95 backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-1 p-6 pt-14">
                {navLinks.map(({ href, label }, i) => (
                  <motion.div
                    key={href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <a
                      href={href}
                      onClick={(e) => {
                        handleNavClick(e, href);
                        setMobileOpen(false);
                      }}
                      className="block rounded-xl px-4 py-3.5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                    >
                      {label}
                    </a>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      </header>
    </motion.div>
  );
}
