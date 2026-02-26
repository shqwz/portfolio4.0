import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experience as experienceData } from "../../data/content";
import { Briefcase } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 * i },
  }),
};

const item = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.2, once: true });

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 bg-[#0f0f14]/85 px-4 py-20 md:px-6"
    >
      <div className="mx-auto max-w-4xl">
        <motion.h2
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center text-3xl font-bold text-white md:text-4xl"
        >
          Опыт
        </motion.h2>

        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-white/10" />

          {experienceData.map((exp, i) => (
            <motion.div
              key={`${exp.period}-${exp.role}`}
              variants={item}
              className="relative flex gap-4 pb-12 last:pb-0 md:gap-6"
            >
              {/* Dot on line */}
              <div className="relative z-10 flex w-12 shrink-0 justify-center pt-1.5">
                <div className="rounded-full border-2 border-[#4f46e5] bg-[#0f0f14] p-1.5">
                  <Briefcase className="h-3 w-3 text-[#4f46e5]" />
                </div>
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1 glass-card rounded-xl border-l-4 border-[#4f46e5] p-6">
                <p className="mb-1 text-sm font-medium text-[#4f46e5]">
                  {exp.period}
                </p>
                <h3 className="mb-1 text-lg font-semibold text-white">
                  {exp.role}
                </h3>
                {exp.company ? (
                  <p className="mb-3 text-slate-400">{exp.company}</p>
                ) : null}
                <p className="text-sm leading-relaxed text-slate-300">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
