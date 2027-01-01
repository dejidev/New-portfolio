import About from "./Components/About";
import Contact from "./Components/Contact";
import Dock from "./Components/Dock";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Loader from "./Components/Loader";
import Result from "./Components/Result";
import Stack from "./Components/Stack";
import Work from "./Components/Work";

const App = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Work />
      <Result />
      <About />
      <Stack />
      <Contact />
    </main>
    <Dock />
    <Loader />
  </>
);

export default App;
