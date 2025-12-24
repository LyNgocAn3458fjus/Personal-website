const skills = [
  { name: "JavaScript", level: 90 },
  { name: "React", level: 85 },
  { name: "Node.js", level: 80 },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="
        scroll-mt-16 py-24
        bg-gray-100
        dark:bg-black
      "
    >
      <div className="max-w-4xl mx-auto px-4">

        {/* TITLE */}
        <h2 className="text-4xl font-bold mb-12 text-center
          text-black dark:text-white">
          Skills
        </h2>

        <div className="space-y-6">
          {skills.map(s => (
            <div key={s.name} data-aos="fade-right">

              {/* LABEL + PERCENT */}
              <div className="flex justify-between mb-1">
                <span className="text-gray-800 dark:text-white">
                  {s.name}
                </span>
                <span className="text-gray-500 dark:text-white/60">
                  {s.level}%
                </span>
              </div>

              {/* BAR BACKGROUND */}
              <div className="
                h-2 rounded
                bg-gray-300
                dark:bg-white/10
              ">
                {/* BAR FILL */}
                <div
                  className="
                    h-2 rounded
                    bg-gradient-to-r from-red-500 to-orange-400
                    transition-all duration-1000
                  "
                  style={{ width: `${s.level}%` }}
                />
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
