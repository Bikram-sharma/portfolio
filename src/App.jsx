import Navbar from "./components/navbar";
import Home from "./components/home";
import About from "./components/about";
import Services from "./components/services";
import Projects from "./components/projects";
import Experience from "./components/experience";
import Certificates from "./components/certificates";
import Motto from "./components/motto";
import OffClock from "./components/off-clock";
import Contact from "./components/contact";
import SideRail from "./components/side-rail";
import Cursor from "./components/cursor";

function App() {
  return (
    <>
      <Cursor />
      <Navbar />
      <SideRail />
      <main>
        <Home />
        <About />
        <Services />
        <Projects />
        <Experience />
        <Certificates />
        <Motto />
        <OffClock />
        <Contact />
      </main>
    </>
  );
}

export default App;
