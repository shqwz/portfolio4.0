import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { contact } from "../../data/content";

function TelegramIcon({ size = 20, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function InstagramIcon({ size = 20, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function scrollTo(href) {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative z-10 border-t border-white/10 bg-[#0f0f14]/90 px-4 py-12 md:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Строка 1: Имя | Роль + соцсети с никами */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-8 md:flex-row md:items-center md:justify-between">
          <p className="text-lg font-semibold text-white">
            {contact.name} <span className="text-slate-500">|</span>{" "}
            <span className="text-slate-400">{contact.role}</span>
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-slate-400 transition hover:border-[#4f46e5]/30 hover:text-white"
            >
              <InstagramIcon size={20} />
              <span className="text-sm font-medium">{contact.instagramHandle}</span>
            </a>
            <a
              href={contact.telegram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-slate-400 transition hover:border-[#4f46e5]/30 hover:text-white"
            >
              <TelegramIcon size={20} />
              <span className="text-sm font-medium">{contact.telegramHandle}</span>
            </a>
            <a
              href={`mailto:${contact.email}`}
              aria-label="Email"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-slate-400 transition hover:border-[#4f46e5]/30 hover:text-white"
            >
              <Mail size={20} />
              <span className="text-sm font-medium">{contact.email}</span>
            </a>
          </div>
        </div>

        {/* Строка 2: Навигация + статус */}
        <div className="flex flex-col gap-6 border-b border-white/10 py-8 md:flex-row md:items-center md:justify-between">
          <nav className="flex flex-wrap gap-6" aria-label="Навигация">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#hero");
              }}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Портфолио
            </a>
            <a
              href="#skills"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#skills");
              }}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Услуги
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#projects");
              }}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Проекты
            </a>
            <a
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#experience");
              }}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Обо мне
            </a>
            <a
              href="#footer"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#footer");
              }}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Контакты
            </a>
          </nav>
          <motion.div
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm font-medium text-emerald-200/90">
              Доступен к заказам
            </span>
          </motion.div>
        </div>

        {/* Копирайт */}
        <p className="pt-10 text-center text-sm text-slate-500">
          © 2026 Все права защищены.
        </p>
      </div>
    </footer>
  );
}
