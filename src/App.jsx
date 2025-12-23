import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Qualification from "./sections/Qualification";
import Projects from "./sections/Projects";
import Certificates from "./sections/Certificates";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <Navbar />
      <main className="pt-24 bg-slate-950">
        <Home />
        <About />
        <Skills />
        <Qualification />
        <Projects />
        <Certificates />
        <Contact />
      </main>
    </>
  );
}

export default App;
