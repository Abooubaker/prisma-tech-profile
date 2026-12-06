import { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Features } from './components/Features';
import { Questionnaire } from './components/Questionnaire';
import { Admin } from './components/Admin';

export function App() {
  const [adminView, setAdminView] = useState(() => window.location.hash === '#admin');

  useEffect(() => {
    const onHash = () => setAdminView(window.location.hash === '#admin');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const openAdmin = () => {
    window.location.hash = 'admin';
    setAdminView(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeAdmin = () => {
    window.location.hash = '';
    setAdminView(false);
  };

  const scrollToQuestionnaire = () => {
    document.getElementById('questionnaire')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (adminView) {
    return <Admin onBack={closeAdmin} />;
  }

  return (
    <main className="min-h-screen w-full bg-black text-[#E1E0CC]">
      <Hero onOpenAdmin={openAdmin} onStartProfile={scrollToQuestionnaire} />
      <About />
      <Features />
      <Questionnaire onOpenAdmin={openAdmin} />
    </main>
  );
}

export default App;
