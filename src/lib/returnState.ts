'use client';

export interface ReturnFolderState {
  section: 'services' | 'projects' | 'why-us';
  category?: string;
  folderId: string;
  scrollY: number;
}

const STORAGE_KEY = 'nf_return_state';

export function saveReturnState(state: ReturnFolderState) {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export function consumeReturnState(
  section: ReturnFolderState['section']
): ReturnFolderState | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ReturnFolderState;
    if (parsed.section !== section) return null;
    window.sessionStorage.removeItem(STORAGE_KEY);
    return parsed;
  } catch {
    return null;
  }
}

export function restoreScrollPosition(scrollY: number) {
  const applyScroll = () => {
    const lenisWin = window as unknown as {
      __nfLenis?: {
        scrollTo: (target: number, opts?: { immediate?: boolean }) => void;
      };
    };
    if (lenisWin.__nfLenis) {
      lenisWin.__nfLenis.scrollTo(scrollY, { immediate: true });
    } else {
      window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });
    }
  };

  window.requestAnimationFrame(() => {
    applyScroll();
    window.setTimeout(applyScroll, 140);
  });
}

