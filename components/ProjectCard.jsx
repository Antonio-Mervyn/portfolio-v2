import { ExternalLink } from "lucide-react";

export default function ProjectCard({ title, img, description, href }) {
  const isList = Array.isArray(description);

  return (
    <div className="group rounded-2xl bg-white/5 p-4 shadow-xl ring-1 ring-white/10 backdrop-blur">
      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl ring-1 ring-white/10">
        <img
          src={img}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>

          {/* Render description as bullets if an array was passed */}
          {isList ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-white/80">
              {description.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-1 text-sm text-white/75">{description}</p>
          )}
        </div>

        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${title}`}
          className="mt-1 inline-flex items-center rounded-lg border border-white/20 px-2 py-1 text-xs text-white/90 hover:bg-white/10"
        >
          <ExternalLink size={16} className="mr-1" /> Repo
        </a>
      </div>
    </div>
  );
}
