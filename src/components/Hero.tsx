'use client';

import { motion } from 'motion/react';
import { Button } from './ui/button';
import { ChevronDown, Play, Sparkles, Zap, FileText } from 'lucide-react';
import { useRouter } from './Router';

export function Hero() {
  const { navigate } = useRouter();
  
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1758876202983-c36dd5019142?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2UlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc1OTcxNjEzNnww&ixlib=rb-4.1.0&q=80&w=1080')`
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--quotekite-blue)]/90 via-[var(--quotekite-blue-light)]/85 to-[var(--quotekite-blue-dark)]/90" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl"
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-24 h-24 bg-[var(--quotekite-orange)]/20 rounded-full blur-xl"
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/3 w-16 h-16 bg-white/5 rounded-full blur-lg"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white/90"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Sparkles className="w-4 h-4 text-[var(--quotekite-orange)]" />
            <span className="text-sm">AI-Powered Quote Generation</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            Close deals fast with{' '}
            <span className="bg-gradient-to-r from-[var(--quotekite-orange)] to-[var(--quotekite-orange-light)] bg-clip-text text-transparent">
              professional quotes
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            Generate polished, client-ready quotes to help you win more business. 
            AI-powered, fast, and easy to use.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <Button
              size="lg"
              className="bg-[var(--quotekite-orange)] hover:bg-[var(--quotekite-orange-dark)] text-white px-8 py-4 text-lg group relative overflow-hidden"
              onClick={() => navigate('trial')}
            >
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
              <span className="relative flex items-center space-x-2">
                <Zap className="w-5 h-5" />
                <span>Try SmartScope Free</span>
              </span>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white/30 text-gray-800 hover:text-white hover:bg-white/10 backdrop-blur-sm px-8 py-4 text-lg group"
              onClick={() => navigate('demo')}
            >
              <span className="flex items-center space-x-2">
                <Play className="w-5 h-5 text-gray-800 group-hover:text-white group-hover:scale-110 transition-all" />
                <span>Watch Demo</span>
              </span>
            </Button>
          </motion.div>

          {/* Floating Animation */}
          <motion.div
            className="flex items-center justify-center space-x-8 pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <motion.div
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <FileText className="w-8 h-8 text-[var(--quotekite-orange)]" />
            </motion.div>
            <motion.div
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
            <motion.div
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            >
              <Zap className="w-8 h-8 text-[var(--quotekite-orange)]" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 hover:text-white transition-colors"
        onClick={scrollToFeatures}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.2 }}
      >
        <ChevronDown className="w-8 h-8" />
      </motion.button>
    </section>
  );
}