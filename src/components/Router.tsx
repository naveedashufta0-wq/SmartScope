'use client';

import { useState, createContext, useContext, ReactNode } from 'react';

type Page = 
  | 'home'
  | 'login'
  | 'signup'
  | 'demo'
  | 'trial'
  | 'features'
  | 'pricing'
  | 'how-it-works'
  | 'contact'
  | 'about'
  | 'blog'
  | 'careers'
  | 'help'
  | 'api-docs'
  | 'integrations'
  | 'templates'
  | 'case-studies'
  | 'community'
  | 'tutorials';

interface RouterContextType {
  currentPage: Page;
  navigate: (page: Page) => void;
  goHome: () => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const navigate = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <RouterContext.Provider value={{ currentPage, navigate, goHome }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const context = useContext(RouterContext);
  if (context === undefined) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
}