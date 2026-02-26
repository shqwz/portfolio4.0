import { motion } from "framer-motion";
import { Download } from "lucide-react";
import Typewriter from "./Typewriter";

const CV_URL = "/images/resume.pdf";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-end overflow-hidden bg-[#0f0f14]/85 px-4 pt-20"
    >
      {/* Силуэт: ч/б, нижняя граница круглая */}
      <div
        className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden sm:justify-start"
        aria-hidden
      >
        <div className="overflow-hidden rounded-b-[30%]">
          <img
src="/images/im1.png"
          alt=""
          className="h-[min(85vh,720px)] w-auto max-w-[90vw] object-contain object-bottom opacity-95"
          />
        </div>
      </div>

      <div className="relative z-10 ml-auto max-w-3xl text-left md:pr-8 lg:pr-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          Привет, я <Typewriter />
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-10 text-lg text-slate-400 sm:text-xl"
        >
          Создаю современные и отзывчивые веб-интерфейсы на React и чистом коде.
        </motion.p>
        <motion.a
          href={CV_URL}
          download
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="btn-glow inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#4f46e5] to-[#7c3aed] px-6 py-3 font-medium text-white transition shadow-lg"
        >
          <Download size={20} />
          Скачать резюме
        </motion.a>
      </div>
    </section>
  );
}
