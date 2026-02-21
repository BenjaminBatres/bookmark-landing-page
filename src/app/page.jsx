import Image from "next/image";
import Navbar from "./components/Navbar";
import Landing from "./components/Landing";
import Features from "./components/Features";
import ExtensionSection from "./components/ExtensionSection";
import FAQSection from "./components/FAQSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Landing />
      <Features />
      <ExtensionSection />
      <FAQSection />
      <Contact />
      <Footer />
    </>
  );
}
