
import { useState } from "react";
import { ExternalLink, Github } from "lucide-react";

export default function ProjectCard({ project }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900">

      {/* Project Image */}
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800"
      >
        {!imageError ? (
          <img
            src={project.preview}
            alt={`${project.title} website screenshot`}
            loading="lazy"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-slate-400">
            <ExternalLink size={35} />
            <span className="text-sm font-medium">
              Project Preview
            </span>
          </div>
        )}

        {/* Project Number */}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-800 shadow backdrop-blur">
          {project.number}
        </span>

        {/* Open Icon */}
        <span className="absolute bottom-4 right-4 rounded-full bg-white p-2 text-slate-800 shadow transition-transform duration-300 group-hover:scale-110">
          <ExternalLink size={18} />
        </span>
      </a>

      {/* Project Details */}
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
            {project.title}
          </h3>
        </div>

        <p className="mb-5 text-sm leading-7 text-slate-600 dark:text-slate-400">
          {project.description}
        </p>

        {/* Technologies */}
        {project.tags && (
          <div className="mb-5 flex flex-wrap gap-2">
            {project.tags.map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Project Links */}
        <div className="flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-700">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Live Demo
              <ExternalLink size={16} />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Github size={18} />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
