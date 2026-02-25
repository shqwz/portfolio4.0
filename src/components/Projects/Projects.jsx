import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { projects as projectsData } from "../../data/content";
import ProjectCard from "./ProjectCard";
import ProjectDetail from "./ProjectDetail";

const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 * i },
  }),
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Projects() {
  const [selectedId, setSelectedId] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.15, once: true });
  const selectedProject = selectedId
    ? projectsData.find((p) => p.id === selectedId)
    : null;

  return (
    <section
      id="projects"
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
          Проекты
        </motion.h2>
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-8 sm:grid-cols-2"
        >
          {projectsData.map((project) => (
            <motion.div key={project.id} variants={item} className="flex h-full">
              {selectedId === project.id ? (
                <div className="aspect-video w-full rounded-2xl" aria-hidden />
              ) : (
                <ProjectCard
                  project={project}
                  onClick={() => setSelectedId(project.id)}
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedId(null)}
              aria-hidden
            />
            <ProjectDetail
              project={selectedProject}
              onClose={() => setSelectedId(null)}
            />
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
