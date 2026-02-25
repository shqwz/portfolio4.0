import { useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";

const MODAL_TRANSITION = { duration: 0.2, ease: [0.32, 0.72, 0, 1] };

export default function ProjectDetail({ project, onClose }) {
  const handleEscape = useCallback(
    (e) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleEscape);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = prevOverflow;
    };
  }, [handleEscape]);

  const hasRepo = Boolean(project.repo?.trim() && project.repo !== "#");

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`project-title-${project.id}`}
      className="fixed left-1/2 top-20 bottom-4 z-50 flex w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 flex-col overflow-hidden rounded-2xl glass border border-white/10 bg-[#0f0f14]/95 shadow-2xl backdrop-blur-xl md:top-24 md:bottom-8 md:w-[calc(100%-4rem)]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={MODAL_TRANSITION}
    >
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-6 md:p-10">
        <div className="mb-4 flex shrink-0 justify-end md:mb-6">
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="rounded-xl p-2.5 text-slate-400 outline-none transition hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-[#4f46e5]/50"
          >
            <X size={24} aria-hidden />
          </button>
        </div>

        <div className="mx-auto w-full flex-1">
          <div className="mb-8 aspect-video overflow-hidden rounded-xl bg-slate-800">
            <img
              src={project.image}
              alt=""
              className="h-full w-full object-cover object-top"
            />
          </div>
          <h2
            id={`project-title-${project.id}`}
            className="mb-4 text-3xl font-bold text-white md:text-4xl"
          >
            {project.title}
          </h2>
          <p className="mb-6 leading-relaxed text-slate-300">
            {project.fullDescription}
          </p>
          <ul className="mb-8 flex flex-wrap gap-2" aria-label="Технологии">
            {project.tags.map((tag) => (
              <li key={tag}>
                <span className="rounded-full bg-[#4f46e5]/20 px-3 py-1 text-sm text-[#a5b4fc]">
                  {tag}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-4">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4f46e5] px-5 py-3 font-medium text-white transition hover:bg-[#4338ca] focus-visible:ring-2 focus-visible:ring-[#4f46e5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f14]"
            >
              <ExternalLink size={18} aria-hidden />
              Открыть сайт
            </a>
            {hasRepo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl glass-card px-5 py-3 font-medium text-slate-300 transition hover:border-[#4f46e5]/30 hover:text-white focus-visible:ring-2 focus-visible:ring-[#4f46e5]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f0f14]"
              >
                <Github size={18} aria-hidden />
                Репозиторий
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
