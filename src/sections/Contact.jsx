export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 px-10 md:px-20 py-20"
    >
      <div className="max-w-5xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white">Contact Me</h2>
          <p className="text-slate-400 mt-2">
            Let’s connect and build something meaningful
          </p>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-4"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-6">
              <h3 className="text-white font-semibold text-lg">Email</h3>
              <p className="text-slate-400 mt-2">sujanhu@example.com</p>
            </div>

            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-6">
              <h3 className="text-white font-semibold text-lg">Phone</h3>
              <p className="text-slate-400 mt-2">+91 XXXXX XXXXX</p>
            </div>

            <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-6">
              <h3 className="text-white font-semibold text-lg">Location</h3>
              <p className="text-slate-400 mt-2">Karnataka, India</p>
            </div>
          </div>

          {/* Contact Form */}
          <form className="bg-slate-900/70 border border-slate-800 rounded-xl p-8 space-y-6">
            <div>
              <label className="block text-slate-300 mb-2">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3
                           text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-2">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3
                           text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 mb-2">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3
                           text-white focus:outline-none focus:border-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg
                         text-white font-medium transition"
            >
              Send Message
            </button>
          </form>

        </div>

      </div>
    </section>
  );
}
