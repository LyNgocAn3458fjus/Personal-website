import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import About from "./components/About";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 dark:bg-zinc-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />

      <main>
        <Hero />
        <About/>
        <Portfolio />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
