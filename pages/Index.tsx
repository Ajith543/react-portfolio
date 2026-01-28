import {
  Hero,
  About,
  Skills,
  Projects,
  Experience,
  Contact,
  Navbar,
  Footer,
} from "@/components/portfolio";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
