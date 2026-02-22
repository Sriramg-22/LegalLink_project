import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PracticeAreas from "./components/PracticeAreas";
import LawyersSection from "./components/LawyersSection";
import Testimonials from "./components/Testimonials";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <PracticeAreas />
      <LawyersSection />
      <Testimonials />
      <ContactForm />
      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;