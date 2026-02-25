import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
          className="mb-12 text-center text-3xl font-bold text-white md:text-4xl"
        >
          Контакты
        </motion.h2>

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
