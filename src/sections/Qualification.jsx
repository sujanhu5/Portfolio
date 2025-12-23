export default function Qualification() {
  const education = [
    {
      year: "2022 – Present",
      title: "SJB Institute of Technology",
      subtitle: "B.E. Computer Science Engineering (3rd Year)",
    },
    {
      year: "2020 – 2022",
      title: "Creative PU College, Karkala",
      subtitle: "Pre-University Education",
    },
    {
      year: "2018 – 2020",
      title: "MK Shetty Central School",
      subtitle: "Class 8 – 10",
    },
    {
      year: "Till 2018",
      title: "Sayadri School (ICSE)",
      subtitle: "Class 1 – 8",
    },
  ];

  return (
    <section
      id="qualification"
      className="min-h-screen bg-slate-950 px-10 md:px-20 py-20"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">Qualification</h2>
          <p className="text-slate-400 mt-2">My academic timeline</p>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        {/* Timeline */}
        <div className="relative border-l border-slate-800 ml-4">

          {education.map((item, index) => (
            <div key={index} className="mb-12 ml-8 relative">

              {/* Dot */}
              <span className="absolute -left-4 top-2 w-3 h-3 bg-blue-500 rounded-full"></span>

              {/* Card */}
              <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-6">
                <p className="text-sm text-blue-400 mb-1">{item.year}</p>
                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-slate-400 mt-1">
                  {item.subtitle}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
