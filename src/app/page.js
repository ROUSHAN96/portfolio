import Navbar from "./component/Navbar";
import Header from "./component/header";
import About from "./component/About";
import Experience from "./component/Experience";
import Skills from "./component/Skills";
import Services from "./component/Services";
import Work from "./component/Work";
import Contact from "./component/Contact";
import Footer from "./component/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Header />
        <About />
        <Experience />
        <Skills />
        <Work />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
