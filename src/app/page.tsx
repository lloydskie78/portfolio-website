import Sidebar from '@/components/Sidebar';
import MobileHeader from '@/components/MobileHeader';
import Intro from '@/components/Intro';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Skills from '@/components/Skills';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Sidebar />
      <MobileHeader />
      <main className="container-width px-6 lg:ml-60">
        <Intro />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
