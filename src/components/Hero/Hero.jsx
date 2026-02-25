import { motion } from "framer-motion";
import { Download } from "lucide-react";
import Typewriter from "./Typewriter";
import ParticleBackground from "./ParticleBackground";

const CV_URL = "/cv.pdf";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0f0f14] px-4 pt-20"
    >
      <ParticleBackground />
      <div className="relative z-10 max-w-3xl text-center">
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
