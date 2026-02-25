import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Send, CheckCircle, Mail } from "lucide-react";
import { contact } from "../../data/content";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.2, once: true });

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Укажите имя";
    if (!form.email.trim()) next.email = "Укажите email";
    else if (!emailRegex.test(form.email)) next.email = "Некорректный формат email";
    if (!form.message.trim()) next.message = "Напишите сообщение";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    // Stub: in production you would POST to Formspree/API
    console.log("Submit:", form);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 bg-[#0f0f14]/85 px-4 py-20 md:px-6"
    >
      <div className="mx-auto max-w-2xl">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center text-3xl font-bold text-white md:text-4xl"
        >
          Контакты
        </motion.h2>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-wrap justify-center gap-6"
        >
          <a
            href={contact.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl glass-card px-5 py-3 text-slate-300 transition hover:border-[#4f46e5]/30 hover:text-white"
          >
            <TelegramIcon size={20} className="shrink-0" />
            <span>@shqwlp</span>
          </a>
          <a
            href={contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl glass-card px-5 py-3 text-slate-300 transition hover:border-[#4f46e5]/30 hover:text-white"
          >
            <InstagramIcon size={20} className="shrink-0" />
            <span>shqw___</span>
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center gap-2 rounded-xl glass-card px-5 py-3 text-slate-300 transition hover:border-[#4f46e5]/30 hover:text-white"
          >
            <Mail size={20} aria-hidden />
            <span>{contact.email}</span>
          </a>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="glass-card flex flex-col items-center gap-4 rounded-2xl p-10 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="rounded-full bg-[#4f46e5]/20 p-4 text-[#4f46e5]"
            >
              <CheckCircle size={48} strokeWidth={1.5} />
            </motion.div>
            <h3 className="text-xl font-semibold text-white">Сообщение отправлено</h3>
            <p className="text-slate-400">
              Спасибо за обращение. Я отвечу вам в ближайшее время.
            </p>
          </motion.div>
        ) : (
          <motion.form
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-6 md:p-8"
          >
            <div className="mb-5">
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Имя
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Ваше имя"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/30"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-400">{errors.name}</p>
              )}
            </div>
            <div className="mb-5">
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@mail.ru"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/30"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-400">{errors.email}</p>
              )}
            </div>
            <div className="mb-6">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Сообщение
              </label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Ваше сообщение..."
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 outline-none transition focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/30"
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-400">{errors.message}</p>
              )}
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-glow w-full rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] px-6 py-4 font-medium text-white transition sm:w-auto sm:px-8"
            >
              <span className="inline-flex items-center gap-2">
                <Send size={20} />
                Отправить
              </span>
            </motion.button>
          </motion.form>
        )}
      </div>
    </section>
  );
}
