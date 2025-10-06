'use client';

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Menu, X, Home } from 'lucide-react';
import { useRouter } from './Router';

export function Header() {
  const { navigate, goHome } = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', icon: Home, action: () => goHome() },
    { label: 'Features', action: () => { goHome(); setTimeout(() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }), 100); } },
    { label: 'How It Works', action: () => { goHome(); setTimeout(() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }), 100); } },
    { label: 'Pricing', action: () => { goHome(); setTimeout(() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }), 100); } },
    { label: 'Contact', action: () => { goHome(); setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100); } },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-white/90 backdrop-blur-sm shadow-sm'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2 cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            onClick={goHome}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-[var(--quotekite-blue)] to-[var(--quotekite-blue-light)] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-[var(--quotekite-blue)]">SmartScope</span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.button
                key={item.label}
                onClick={item.action}
                className="relative text-gray-700 hover:text-[var(--quotekite-blue)] transition-colors duration-200 py-2 group cursor-pointer bg-transparent border-none"
                whileHover={{ y: -2 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <span className="flex items-center space-x-1">
                  {item.icon && <item.icon className="w-4 h-4" />}
                  <span>{item.label}</span>
                </span>
                <motion.div
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-[var(--quotekite-orange)] transition-all duration-300 group-hover:w-full"
                />
              </motion.button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant="ghost" 
              className="hover:text-[var(--quotekite-blue)]"
              onClick={() => navigate('login')}
            >
              Login
            </Button>
            <Button 
              className="bg-[var(--quotekite-orange)] hover:bg-[var(--quotekite-orange-dark)] text-white"
              onClick={() => navigate('trial')}
            >
              Try Free
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className={`md:hidden overflow-hidden ${
            isMobileMenuOpen ? 'max-h-64' : 'max-h-0'
          }`}
          initial={false}
          animate={{
            height: isMobileMenuOpen ? 'auto' : 0,
            opacity: isMobileMenuOpen ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="py-4 border-t border-gray-200">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  item.action();
                  setIsMobileMenuOpen(false);
                }}
                className="block w-full text-left py-3 text-gray-700 hover:text-[var(--quotekite-blue)] transition-colors border-b border-gray-100 last:border-b-0 bg-transparent border-none"
              >
                <span className="flex items-center space-x-2">
                  {item.icon && <item.icon className="w-4 h-4" />}
                  <span>{item.label}</span>
                </span>
              </button>
            ))}
            <div className="flex items-center space-x-4 pt-4">
              <Button 
                variant="ghost" 
                className="flex-1"
                onClick={() => {
                  navigate('login');
                  setIsMobileMenuOpen(false);
                }}
              >
                Login
              </Button>
              <Button 
                className="flex-1 bg-[var(--quotekite-orange)] hover:bg-[var(--quotekite-orange-dark)] text-white"
                onClick={() => {
                  navigate('trial');
                  setIsMobileMenuOpen(false);
                }}
              >
                Try Free
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}