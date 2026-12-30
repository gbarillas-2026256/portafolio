import { useCallback, useEffect, useRef, useState } from 'react';
import { useApp } from './context/AppContext';
import { CONTACT } from './data/portfolioData';
import { NAV_TABS, VALID_TABS } from './data/navigation';
import Navbar from './components/Navbar';
import OverviewSection from './components/OverviewSection';
import ProjectsSection from './components/ProjectsSection';
import TimelineSection from './components/TimelineSection';
import StackSection from './components/StackSection';
import CertificationsSection from './components/CertificationsSection';
import ContactFooter from './components/ContactFooter';
import ProjectModal from './components/ProjectModal';
import PhotoModal from './components/PhotoModal';
import DragoAssistant from './components/DragoAssistant';
import MillenniumChaosTransition from './components/MillenniumChaosTransition';

function readTabFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get('tab');
    if (VALID_TABS.includes(fromQuery)) return fromQuery;
    const fromHash = window.location.hash.replace('#', '');
    if (VALID_TABS.includes(fromHash)) return fromHash;
  } catch {
    /* ignore URL parsing errors */
  }
  return 'inicio';
}

function getTabLabel(tabId, nav) {
  return nav[NAV_TABS.find((tab) => tab.id === tabId)?.labelKey] || nav.home;
}

export default function App() {
  const { lang, theme, t } = useApp();
  const [activeTab, setActiveTab] = useState(readTabFromUrl);
  const [selectedProject, setSelectedProject] = useState(null);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [toast, setToast] = useState('');
  const transitionRef = useRef(null);
  const mainRef = useRef(null);
  const pendingTabRef = useRef(null);
  const navigationEffectRef = useRef(null);
  const toastTimerRef = useRef(0);

  useEffect(() => () => window.clearTimeout(toastTimerRef.current), []);

  useEffect(() => {
    const focus = navigationEffectRef.current;
    if (!focus) return;
    navigationEffectRef.current = null;
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (focus === 'main') mainRef.current?.focus({ preventScroll: true });
  }, [activeTab]);

  const syncUrlTab = useCallback((nextTab) => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', nextTab);
      url.hash = '';
      window.history.pushState({ tab: nextTab }, '', url.toString());
    } catch {
      /* ignore history restrictions */
    }
  }, []);

  // Soporta botones Atrás / Adelante del navegador entre pestañas
  useEffect(() => {
    const onPopState = () => {
      transitionRef.current?.cancel();
      pendingTabRef.current = null;
      navigationEffectRef.current = null;
      setSelectedProject(null);
      setPhotoOpen(false);
      setActiveTab(readTabFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Cambio de pestaña pasando por la transición Galería Chaos × Artículos del Milenio
  const navigateToTab = useCallback(
    (nextTab, { focus = 'main' } = {}) => {
      if (!VALID_TABS.includes(nextTab)) return;
      if (nextTab === activeTab) {
        transitionRef.current?.cancel();
        pendingTabRef.current = null;
        return;
      }
      if (pendingTabRef.current === nextTab) return;
      pendingTabRef.current = nextTab;

      const label = getTabLabel(nextTab, t.nav);
      const runSwap = () => {
        pendingTabRef.current = null;
        navigationEffectRef.current = focus;
        setActiveTab(nextTab);
        syncUrlTab(nextTab);
      };

      if (transitionRef.current) {
        transitionRef.current.play({
          theme,
          tabLabel: label,
          statusText: t.transition.status,
          onMid: runSwap,
        });
      } else {
        runSwap();
      }
    },
    [activeTab, syncUrlTab, t.nav, t.transition.status, theme]
  );

  const handleCopyEmail = useCallback(async () => {
    window.clearTimeout(toastTimerRef.current);
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setToast(t.contact.copied);
      toastTimerRef.current = window.setTimeout(() => setToast(''), 2200);
      return true;
    } catch {
      setToast(t.contact.copyFailed + ' ' + CONTACT.email);
      toastTimerRef.current = window.setTimeout(() => setToast(''), 4000);
      return false;
    }
  }, [t.contact.copied, t.contact.copyFailed]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        style={{ color: 'var(--badge-fg)' }}
      >
        {lang === 'es' ? 'Ir al contenido principal' : 'Skip to main content'}
      </a>

      <MillenniumChaosTransition ref={transitionRef} />

      <Navbar activeTab={activeTab} onNavigateTab={navigateToTab} />

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        <div key={activeTab} className="tab-panel-enter">
          {activeTab === 'inicio' && (
            <OverviewSection
              onOpenPhoto={() => setPhotoOpen(true)}
              onCopyEmail={handleCopyEmail}
              onNavigateTab={navigateToTab}
              onSelectProject={setSelectedProject}
            />
          )}
          {activeTab === 'proyectos' && (
            <ProjectsSection onSelectProject={setSelectedProject} />
          )}
          {activeTab === 'recorrido' && (
            <TimelineSection onNavigateTab={navigateToTab} />
          )}
          {activeTab === 'stack' && (
            <StackSection onNavigateTab={navigateToTab} />
          )}
          {activeTab === 'certificaciones' && <CertificationsSection />}
          {activeTab === 'contacto' && (
            <ContactFooter onCopyEmail={handleCopyEmail} />
          )}
        </div>
      </main>

      <footer className="border-t border-line bg-surface/60 px-4 py-5 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-[11px] text-muted">
            © 2026 Gustavo Barillas · Mixco, Guatemala
          </p>
          <p className="font-mono text-[11px] text-muted">{t.contact.footerNote}</p>
        </div>
      </footer>

      <DragoAssistant onNavigateTab={navigateToTab} />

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
