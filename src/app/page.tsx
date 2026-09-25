import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ForBusinesses from "@/components/ForBusinesses";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import ScrollProgress from "@/components/ScrollProgress";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import WhatsAppButton from "@/components/WhatsAppButton";
import Words from "@/components/Words";
import { site } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: site.email,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Pondicherry", addressCountry: "IN" },
  alumniOf: site.university,
  knowsLanguage: site.languages,
};

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <Words />
        <Portfolio />
        <Services />
        <ForBusinesses />
        <Process />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
