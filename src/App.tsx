import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Interests } from './components/Interests';
import { Navbar } from './components/Navbar';
import { NeuralBackground } from './components/NeuralBackground';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { useGitHubData } from './hooks/useGitHubData';

function App() {
  const { user, repos, loading, error } = useGitHubData();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#FFFFFF] text-[#111111]">
        <NeuralBackground />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About githubUser={user} />
          <Interests />
          <Skills />
          <Projects repos={repos} loading={loading} error={error} />
          <Education />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
