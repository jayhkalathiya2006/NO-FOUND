'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react';
import type { ProjectItem } from '@/data/projects';
import { soundEngine } from '@/lib/audio';

export type ThemeMode = 'dark' | 'light';
export type CursorMode = 'default' | 'pointer' | 'drag' | 'hold' | 'view' | 'explore' | 'hide';
export type LegalDoc = 'privacy' | 'terms' | null;

const THEME_EVENT = 'nf-theme-change';
const ENTERED_EVENT = 'nf-entered-change';

function subscribeEntered(callback: () => void) {
  window.addEventListener(ENTERED_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(ENTERED_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getEnteredSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem('nf_entered') === '1';
  } catch {
    return false;
  }
}

function getEnteredServerSnapshot(): boolean {
  return false;
}

function subscribeTheme(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  if (typeof document !== 'undefined') {
    return (document.documentElement.getAttribute('data-theme') as ThemeMode) || 'light';
  }
  return 'light';
}

function getThemeServerSnapshot(): ThemeMode {
  return 'light';
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

interface ExperienceContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  entered: boolean;
  entering: boolean;
  startEntering: () => void;
  enterExperience: (withAudio: boolean) => void;
  audioEnabled: boolean;
  toggleAudio: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  activeSection: string;
  setActiveSection: (id: string) => void;
  cursorMode: CursorMode;
  setCursorMode: (mode: CursorMode) => void;
  holdProgress: number;
  setHoldProgress: (val: number) => void;
  contactService: string;
  setContactService: (serviceName: string) => void;
  requestServiceQuote: (serviceName: string) => void;
  activeProject: ProjectItem | null;
  setActiveProject: (project: ProjectItem | null) => void;
  legalDoc: LegalDoc;
  setLegalDoc: (doc: LegalDoc) => void;
  reducedMotion: boolean;
  scrollToSection: (id: string) => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const entered = useSyncExternalStore(
    subscribeEntered,
    getEnteredSnapshot,
    getEnteredServerSnapshot
  );
  const [entering, setEntering] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [cursorMode, setCursorMode] = useState<CursorMode>('default');
  const [holdProgress, setHoldProgress] = useState(0);
  const [contactService, setContactService] = useState('AI Application Development');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  useEffect(() => {
    try {
      window.localStorage.removeItem('no-found-theme-v1');
      window.localStorage.removeItem('no-found-theme-v2');
      window.localStorage.removeItem('no-found-theme-v3');
    } catch {}
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  useEffect(() => {
    const locked = !entered || menuOpen || Boolean(activeProject);
    const val = locked ? 'hidden' : '';
    document.documentElement.style.overflow = val;
    document.body.style.overflow = val;
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [entered, menuOpen, activeProject]);

  useEffect(() => {
    return () => {
      soundEngine.dispose();
    };
  }, []);

  const setTheme = useCallback((mode?: ThemeMode) => {
    const newTheme = mode || 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const current = document.documentElement.getAttribute('data-theme') as ThemeMode;
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  const startEntering = useCallback(() => {
    setEntering(true);
  }, []);

  const enterExperience = useCallback((withAudio: boolean) => {
    if (withAudio) {
      soundEngine.enable();
      soundEngine.playEnterReveal();
      setAudioEnabled(true);
    } else {
      soundEngine.disable();
      setAudioEnabled(false);
    }
    try {
      window.sessionStorage.setItem('nf_entered', '1');
    } catch {}
    window.dispatchEvent(new Event(ENTERED_EVENT));
  }, []);

  const toggleAudio = useCallback(() => {
    const next = soundEngine.toggle();
    setAudioEnabled(next);
  }, []);

  const toggleMenu = useCallback(() => {
    setMenuOpen((prev) => {
      soundEngine.playClick();
      return !prev;
    });
  }, []);

  const scrollToSection = useCallback(
    (id: string) => {
      setMenuOpen(false);
      setActiveProject(null);
      soundEngine.playTransition();
      const target = document.getElementById(id);
      if (!target) return;
      const lenisWin = window as unknown as {
        __nfLenis?: {
          scrollTo: (el: HTMLElement, opts?: { offset?: number; duration?: number }) => void;
        };
      };
      if (lenisWin.__nfLenis) {
        lenisWin.__nfLenis.scrollTo(target, { offset: 0, duration: 1.25 });
      } else {
        target.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [reducedMotion]
  );

  const requestServiceQuote = useCallback(
    (serviceName: string) => {
      setContactService(serviceName);
      soundEngine.playClick();
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  useEffect(() => {
    if (!entered) return;
    const ids = ['hero', 'about', 'services', 'projects', 'ai-lab', 'process', 'why-us', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [entered]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (legalDoc) setLegalDoc(null);
        else if (activeProject) setActiveProject(null);
        else if (menuOpen) setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalDoc, activeProject, menuOpen]);

  return (
    <ExperienceContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        entered,
        entering,
        startEntering,
        enterExperience,
        audioEnabled,
        toggleAudio,
        menuOpen,
        setMenuOpen,
        toggleMenu,
        activeSection,
        setActiveSection,
        cursorMode,
        setCursorMode,
        holdProgress,
        setHoldProgress,
        contactService,
        setContactService,
        requestServiceQuote,
        activeProject,
        setActiveProject,
        legalDoc,
        setLegalDoc,
        reducedMotion,
        scrollToSection,
      }}
    >
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience() {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error('useExperience must be used inside ExperienceProvider');
  }
  return ctx;
}
