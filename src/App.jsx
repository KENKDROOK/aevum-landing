import "./styles/global.css";
import "./styles/shared.css";

import Navbar   from "./components/Navbar";
import Hero     from "./components/Hero";
import About    from "./components/About";
import Services from "./components/Services";
import Contact  from "./components/Contact";
import Footer   from "./components/Footer";
import Happy from "./components/Happy";
import Counter from "./components/Counter";
import Togggle from "./components/Toggle";
import NameInput from "./components/NameInput";
import Child from "./components/Child";

/**
 * Smooth-scrolls to a section by its id.
 */
function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function App() {
  const handleChild = () => alert("Hello There")
  return (
    <>
      <Navbar onScrollTo={scrollTo} />
      <Hero    onScrollTo={scrollTo} />
      <About />
      <Services />
      <Contact />
      <Footer />
      <Happy name="Karthik"/>
      <Counter></Counter>
      <Togggle></Togggle>
      <NameInput></NameInput>
      <Child onChild={handleChild}></Child>

    </>
  );
}
