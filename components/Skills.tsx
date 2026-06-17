type SkillGroup = {
  category: string;
  items: string[];
};

const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: ["Python", "C++", "Java"],
  },
  {
    category: "Frontend",
    items: ["HTML", "CSS"],
  },
  {
    category: "Tools",
    items: ["Git"],
  },
  {
    category: "Spoken Languages",
    items: [
      "English (Native)",
      "Mandarin (Native)",
      "Spanish (Fluent)",
      "French (Intermediate)",
    ],
  },
];

export default function Skills() {
  return (
    <div className="py-24 px-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-900 mb-10">Skills</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-4">
              {group.category}
            </h3>
            <ul className="space-y-2">
              {group.items.map((skill) => (
                <li key={skill} className="text-gray-700">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
