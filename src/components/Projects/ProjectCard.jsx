import { motion } from "framer-motion";

export default function ProjectCard({ project, onClick }) {
  return (
    <motion.article
      layoutId={`project-${project.id}`}
      onClick={onClick}
      className="glass-card group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl transition hover:border-[#4f46e5]/30"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="aspect-video shrink-0 overflow-hidden bg-slate-800">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover object-top transition group-hover:scale-105"
        />
      </div>
      <div className="flex min-h-[140px] flex-1 flex-col p-6">
        <h3 className="mb-2 text-xl font-semibold text-white">{project.title}</h3>
        <p className="mb-4 line-clamp-2 flex-1 text-sm text-slate-400">{project.shortDescription}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#4f46e5]/20 px-3 py-1 text-xs text-[#a5b4fc]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
