export default function Skills() {
  const skills = [
    { title: "C / C++", category: "Languages" },
    { title: "Python", category: "Languages" },
    { title: "Java", category: "Languages" },
    { title: "JavaScript", category: "Web" },
    { title: "React", category: "Web" },
    { title: "Django", category: "Frameworks" },
    { title: "Networking", category: "Systems" },
    { title: "Git & GitHub", category: "Tools" },
  ];

  return (
    <section
      id="skills"
      className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 px-10 md:px-20 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">Skills & Expertise</h2>
          <p className="text-slate-400 mt-2">
            Tools and technologies I work with
          </p>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-slate-900/70 border border-slate-800 rounded-xl p-6
                         hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10
                         transition duration-300"
            >
              <h3 className="text-lg font-semibold text-white">
                {skill.title}
              </h3>
              <p className="text-sm text-slate-400 mt-2">
                {skill.category}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
