export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-950 px-10 md:px-20 py-20"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white">About Me</h2>
          <div className="w-16 h-1 bg-blue-500 mt-2"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Text */}
          <div>
            <p className="text-slate-300 leading-relaxed mb-6">
              Currently a 3rd year Computer Science Engineering student at
              <span className="text-white font-medium"> SJB Institute of Technology</span>.
              I enjoy understanding how complex systems work and building efficient,
              scalable software solutions.
            </p>

            <p className="text-slate-300 leading-relaxed">
              I’m especially interested in the intersection of
              <span className="text-blue-400 font-medium"> Finance and Technology</span>,
              along with <span className="text-blue-400 font-medium">Cybersecurity</span>,
              where I focus on building secure and reliable applications.
            </p>
          </div>

          {/* Right Cards */}
          <div className="grid grid-cols-2 gap-6">

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h3 className="text-blue-500 text-xl font-bold">3+</h3>
              <p className="text-slate-300 mt-2">Years Coding</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h3 className="text-blue-500 text-xl font-bold">5+</h3>
              <p className="text-slate-300 mt-2">Major Projects</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 col-span-2">
              <p className="text-slate-300">
                Areas of Interest:
              </p>
              <ul className="mt-3 text-slate-400 list-disc list-inside">
                <li>Software Development</li>
                <li>Cybersecurity</li>
                <li>Financial Technology</li>
                <li>System Networking</li>
              </ul>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
