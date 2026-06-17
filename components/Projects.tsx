type Project = {
  title: string;
  period: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
};

const projects: Project[] = [
  {
    title: "Project Periodic",
    period: "Apr 2024 – Aug 2024",
    description:
      "Educational video game built over 6 months in GameMaker Language, designed to spark youth interest in Chemistry. Designed and implemented enemy AI movement and oversaw game design — logic, sprites, and background art.",
    tags: ["GameMaker Language", "Game Design", "Education"],
  },
];

export default function Projects() {
  return (
    <div className="py-24 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-10">Projects</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <div
            key={p.title}
            className="rounded-xl border border-gray-200 p-6 flex flex-col gap-4"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{p.title}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{p.period}</p>
            </div>
            <p className="text-gray-600 text-sm flex-1">{p.description}</p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-gray-100 text-gray-600 rounded-full px-3 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>
            {(p.github || p.live) && (
              <div className="flex gap-4 text-sm font-medium">
                {p.github && (
                  <a href={p.github} className="text-gray-900 hover:underline">
                    GitHub ↗
                  </a>
                )}
                {p.live && (
                  <a href={p.live} className="text-gray-900 hover:underline">
                    Live ↗
                  </a>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
