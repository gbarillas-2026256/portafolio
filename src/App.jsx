import { useCallback, useState } from 'react';
import { useApp } from './context/AppContext';
import { CONTACT } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectsSection from './components/ProjectsSection';
import ProjectModal from './components/ProjectModal';
import TimelineAndStack from './components/TimelineAndStack';
import CertificationsSection from './components/CertificationsSection';
import ContactFooter from './components/ContactFooter';
import DragoAssistant from './components/DragoAssistant';
import PhotoModal from './components/PhotoModal';

export default function App() {
  const { lang, t } = useApp();
  const [selectedProject, setSelectedProject] = useState(null);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [toast, setToast] = useState('');

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setToast(t.contact.copied);
      window.setTimeout(() => setToast(''), 2200);
      return true;
    } catch {
      setToast(CONTACT.email);
      window.setTimeout(() => setToast(''), 2600);
      return false;
    }
  }, [t.contact.copied]);

  return (
    <div className="min-h-screen">
      <a
        href="#proyectos"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        style={{ color: 'var(--badge-fg)' }}
      >
        {lang === 'es' ? 'Ir a proyectos' : 'Skip to projects'}
      </a>

      <Navbar />

      <main>
        <Hero
          onOpenPhoto={() => setPhotoOpen(true)}
          onCopyEmail={handleCopyEmail}
        />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <TimelineAndStack />
        <CertificationsSection />
      </main>

      <ContactFooter onCopyEmail={handleCopyEmail} />

      <DragoAssistant />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <PhotoModal open={photoOpen} onClose={() => setPhotoOpen(false)} />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-line-strong bg-surface px-4 py-2 font-mono text-xs font-semibold text-ink shadow-panel"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
