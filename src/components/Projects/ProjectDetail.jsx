import { motion } from "framer-motion";
import { ExternalLink, Github, X } from "lucide-react";

export default function ProjectDetail({ project, onClose }) {
  return (
    <motion.div
      layoutId={`project-${project.id}`}
      className="fixed inset-4 z-50 overflow-y-auto rounded-2xl glass border border-white/10 bg-[#0f0f14]/95 backdrop-blur-xl md:inset-8 lg:inset-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative min-h-full p-6 md:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white md:right-6 md:top-6"
        >
          <X size={24} />
        </button>

        <div className="mx-auto max-w-3xl">
          <div className="aspect-video overflow-hidden rounded-xl bg-slate-800 mb-8">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-4xl">
            {project.title}
          </h2>
          <p className="mb-6 text-slate-300 leading-relaxed">
            {project.fullDescription}
          </p>
          <div className="mb-8 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#4f46e5]/20 px-3 py-1 text-sm text-[#a5b4fc]"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-4">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4f46e5] px-5 py-3 font-medium text-white transition hover:bg-[#4338ca]"
            >
              <ExternalLink size={18} />
              Открыть сайт
            </a>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl glass-card px-5 py-3 font-medium text-slate-300 transition hover:border-[#4f46e5]/30 hover:text-white"
            >
              <Github size={18} />
              Репозиторий
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
