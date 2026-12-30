
import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

export default function ProjectCard({ project, lang, t }) {
  const [imageError, setImageError] = useState(false);
  const ar = lang === "ar";

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-soft dark:border-slate-700 dark:bg-slate-900">

      {/* Project Image */}
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative block aspect-[16/10] overflow-hidden bg-gradient-to-br ${project.tone || "from-slate-100 to-white"}`}
      >
        {!imageError && project.preview ? (
          <img
            src={project.preview}
            alt={`${project.title} website screenshot`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-400">
            <span className="text-3xl font-extrabold tracking-widest">
              {project.symbol || project.title}
            </span>
            <span className="text-sm font-medium">
              {ar ? "معاينة المشروع" : "Project Preview"}
            </span>
          </div>
        )}

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800 shadow backdrop-blur">
          {project.number}
        </span>

        <span className="absolute bottom-4 right-4 rounded-full bg-white p-2 text-slate-800 shadow transition-transform duration-300 group-hover:scale-110">
          <ExternalLink size={18} />
        </span>
      </a>

      {/* Project Details */}
      <div className="p-6">
        <h3 className="text-xl font-extrabold text-slate-900 transition-colors group-hover:text-violet dark:text-white">
          {ar ? project.titleAr : project.title}
        </h3>

        <p className="mt-2 min-h-[72px] text-sm leading-7 text-slate-600 dark:text-slate-400">
          {ar ? project.descriptionAr : project.description}
        </p>

        {/* Technologies */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags?.map((tag, index) => (
            <span
              key={`${tag}-${index}`}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-700">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 text-xs font-bold text-white transition "
          >
            {t?.viewProject || (ar ? "عرض المشروع" : "Live Demo")}
            <ExternalLink size={15} />
          </a>

          {project.github && project.github !== "#" && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub ${project.title}`}
              className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Github size={17} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
