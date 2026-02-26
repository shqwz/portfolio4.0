import { useState, useRef, useCallback, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects as projectsData } from "../../data/content";
import ProjectCard from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";

const OVERLAY_TRANSITION = { duration: 0.2, ease: [0.32, 0.72, 0, 1] };

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Projects({ onModalOpenChange }) {
  const [selectedId, setSelectedId] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.15, once: true });

  const selectedProject =
    selectedId != null
      ? projectsData.find((p) => p.id === selectedId) ?? null
      : null;

  useEffect(() => {
    onModalOpenChange?.(selectedId != null);
  }, [selectedId, onModalOpenChange]);

  const handleClose = useCallback(() => setSelectedId(null), []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative scroll-mt-20 bg-[#0f0f14]/85 px-4 py-20 md:px-6"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          id="projects-heading"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center text-3xl font-bold text-white md:text-4xl"
        >
          Проекты
        </motion.h2>

        <motion.ul
          variants={listVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
          role="list"
        >
          {projectsData.map((project) => (
            <motion.li
              key={project.id}
              variants={itemVariants}
              className="flex min-w-0 h-full"
            >
              {selectedId === project.id ? (
                <div
                  className="glass-card flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl"
                  aria-hidden
                  data-placeholder
                >
                  <div className="aspect-video min-w-0 w-full shrink-0 bg-slate-800/50" />
                  <div className="min-h-[140px] flex-1 p-6" />
                </div>
              ) : (
                <ProjectCard
                  project={project}
                  onClick={() => setSelectedId(project.id)}
                />
              )}
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={OVERLAY_TRANSITION}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={handleClose}
              aria-hidden
            />
            <ProjectDetail
              key={selectedProject.id}
              project={selectedProject}
              onClose={handleClose}
            />
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
