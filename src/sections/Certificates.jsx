export default function Certificates() {
  const certificates = [
    {
      title: "Cybersecurity Fundamentals",
      issuer: "Coursera",
      year: "2024",
    },
    {
      title: "Python for Everybody",
      issuer: "University of Michigan",
      year: "2023",
    },
    {
      title: "React Basics",
      issuer: "Meta",
      year: "2024",
    },
    {
      title: "Networking Essentials",
      issuer: "Cisco",
      year: "2023",
    },
  ];

  return (
    <section
      id="certificates"
      className="min-h-screen bg-slate-950 px-10 md:px-20 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">Certificates</h2>
          <p className="text-slate-400 mt-2">
            Courses and certifications I’ve completed
          </p>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className="bg-slate-900/70 border border-slate-800 rounded-xl p-6
                         hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/10
                         transition duration-300"
            >
              <h3 className="text-lg font-semibold text-white">
                {cert.title}
              </h3>

              <p className="text-slate-400 mt-2">
                {cert.issuer}
              </p>

              <p className="text-sm text-blue-400 mt-1">
                {cert.year}
              </p>

              <button
                className="mt-4 w-full border border-slate-600 text-slate-300
                           py-2 rounded-lg hover:border-white hover:text-white
                           transition text-sm"
              >
                View Certificate
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
