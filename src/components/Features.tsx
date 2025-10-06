'use client';

import { motion } from 'motion/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Brain, Camera, FileDown, History, Sparkles, Zap } from 'lucide-react';
import { useRouter } from './Router';

export function Features() {
  const { navigate } = useRouter();
  const features = [
    {
      image: "https://images.unsplash.com/photo-1758873268851-feebbfb1d037?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBjb2xsYWJvcmF0aW9uJTIwdGVhbXxlbnwxfHx8fDE3NTk2NTMzODF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Brain,
      title: 'SmartScope™ AI',
      description: 'Transform rough notes into polished, professional scope language that impresses clients.',
      gradient: 'from-purple-500 to-blue-600',
      delay: 0.1,
    },
    {
      image: "https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx8YnVzaW5lc3MlMjBhbmFseXRpY3MlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzU5NzI0NjM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Camera,
      title: 'Photo Upload',
      description: 'Attach site photos for clarity and context that helps clients visualize the project.',
      gradient: 'from-green-500 to-teal-600',
      delay: 0.2,
    },
    {
      image: "https://images.unsplash.com/photo-1758626052247-79003b45f802?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx8YXV0b21hdGlvbiUyMHRlY2hub2xvZ3klMjB3b3JrZmxvd3xlbnwxfHx8fDE3NTk3Mjk1NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: FileDown,
      title: 'Branded PDF Export',
      description: 'Generate client-ready quote documents with your branding and professional formatting.',
      gradient: 'from-orange-500 to-red-600',
      delay: 0.3,
    },
    {
      image: "https://images.unsplash.com/photo-1758873268851-feebbfb1d037?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBjb2xsYWJvcmF0aW9uJTIwdGVhbXxlbnwxfHx8fDE3NTk2NTMzODF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: History,
      title: 'Quote Storage & History',
      description: 'Reuse and revise past quotes to speed up your workflow and maintain consistency.',
      gradient: 'from-indigo-500 to-purple-600',
      delay: 0.4,
    },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-[var(--quotekite-orange)]/10 rounded-full px-4 py-2 mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Sparkles className="w-4 h-4 text-[var(--quotekite-orange)]" />
            <span className="text-[var(--quotekite-orange)] font-medium">FEATURES</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--quotekite-blue)] mb-6">
            Everything you need to succeed
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Powerful AI-driven tools designed to streamline your quoting process and help you win more business.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: feature.delay }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <Card className="h-full bg-white/70 backdrop-blur-sm border-0 shadow-lg hover:shadow-2xl transition-all duration-500 group-hover:bg-white relative overflow-hidden">
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ backgroundImage: `url('${feature.image}')` }}
                />
                
                {/* Hover Background Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />
                
                <CardHeader className="relative">
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <CardTitle className="text-2xl font-bold text-[var(--quotekite-blue)] group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[var(--quotekite-blue)] group-hover:to-[var(--quotekite-blue-light)] group-hover:bg-clip-text transition-all duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-lg text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                    {feature.description}
                  </CardDescription>
                  
                  {/* Animated Arrow - Always Visible */}
                  <motion.div
                    className="mt-6 flex items-center text-[var(--quotekite-orange)] opacity-100 transition-opacity duration-300 cursor-pointer"
                    initial={{ x: -20 }}
                    whileInView={{ x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    onClick={() => navigate('features')}
                  >
                    <span className="font-medium mr-2">Learn more</span>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <Zap className="w-4 h-4" />
                    </motion.div>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.button
            className="bg-[var(--quotekite-orange)] hover:bg-[var(--quotekite-orange-dark)] text-white px-8 py-4 rounded-lg font-medium text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('trial')}
          >
            Start Your Free Trial
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}