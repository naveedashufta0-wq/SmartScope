import { RouterProvider, useRouter } from './components/Router';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { LoginPage } from './components/pages/LoginPage';
import { DemoPage } from './components/pages/DemoPage';
import { TrialPage } from './components/pages/TrialPage';
import { Toaster } from './components/ui/sonner';

function AppContent() {
  const { currentPage } = useRouter();

  const renderPage = () => {
    switch (currentPage) {
      case 'login':
      case 'signup':
        return <LoginPage />;
      case 'demo':
        return <DemoPage />;
      case 'trial':
        return <TrialPage />;
      case 'home':
      default:
        return (
          <>
            <Header />
            <main>
              <Hero />
              <Features />
              <HowItWorks />
              <Testimonials />
              <Pricing />
              <Contact />
            </main>
            <Footer />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {renderPage()}
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppContent />
    </RouterProvider>
  );
}