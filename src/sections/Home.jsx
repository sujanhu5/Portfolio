export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-b from-slate-950 to-slate-900 px-10 md:px-20"
    >
      <div className="max-w-4xl">

        <p className="text-blue-400 text-sm mb-3 tracking-widest uppercase">
          Software Development Enthusiast
        </p>

        <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
          Hi, I’m <br />
          <span className="text-blue-500">Sujan H U</span>
        </h1>

        <p className="mt-6 text-slate-300 max-w-xl leading-relaxed">
          I’m a 3rd year Computer Science Engineering student passionate about
          Cybersecurity, Finance, and building modern web applications using React.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium transition">
            View Projects
          </button>

          <button className="border border-slate-600 hover:border-white px-6 py-3 rounded-lg font-medium text-slate-300 hover:text-white transition">
            Contact Me
          </button>
        </div>

      </div>
    </section>
  );
}
