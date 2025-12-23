export default function Projects() {
  const projects = [
    {
      title: "Financial Portfolio Tracker",
      description:
        "A dashboard to manage and visualize personal investment portfolios with real-time updates.",
      tech: ["React", "Tailwind", "Finance"],
      code: "https://github.com/yourusername/portfolio-tracker",
      demo: "#",
    },
    {
      title: "Secure Chat Application",
      description:
        "End-to-end encrypted messaging platform focusing on cybersecurity and data privacy.",
      tech: ["Python", "Django", "Cybersecurity"],
      code: "https://github.com/yourusername/secure-chat",
      demo: "#",
    },
    {
      title: "Network Traffic Analyzer",
      description:
        "Tool to monitor and visualize network packets for debugging and security auditing.",
      tech: ["C++", "Networking", "Systems"],
      code: "https://github.com/yourusername/network-analyzer",
      demo: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 px-10 md:px-20 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">Projects</h2>
          <p className="text-slate-400 mt-2">
            Recent projects I’ve worked on
          </p>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-900/70 border border-slate-800 rounded-xl p-6
                         hover:border-blue-500 transition"
            >
              <h3 className="text-xl font-semibold text-white">
                {project.title}
              </h3>

              <p className="text-slate-400 mt-3">
                {project.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mt-6">
                <a
                  href={project.code}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 border border-slate-600 rounded-lg text-slate-300
                             hover:border-white hover:text-white transition text-sm"
                >
                  Code
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg
                             text-white transition text-sm"
                >
                  Demo
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
