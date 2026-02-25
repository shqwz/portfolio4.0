import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "../../data/content";

const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 * i },
  }),
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 },
  },
};

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.2, once: true });

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 bg-[#0f0f14]/85 px-4 py-20 md:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center text-3xl font-bold text-white md:text-4xl"
        >
          Навыки
        </motion.h2>
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
        >
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                variants={item}
                whileHover={{
                  y: -4,
                  boxShadow: "0 12px 24px -8px rgba(79, 70, 229, 0.25), 0 0 0 1px rgba(79, 70, 229, 0.2)",
                  transition: { duration: 0.2 },
                }}
                className="glass-card flex flex-col items-center gap-3 rounded-xl p-6 transition"
              >
                <div className="rounded-lg bg-[#4f46e5]/20 p-3 text-[#4f46e5]">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                <span className="text-center text-sm font-medium text-slate-200">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
