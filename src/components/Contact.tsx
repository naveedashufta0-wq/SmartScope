'use client';

import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { toast } from 'sonner@2.0.3';
import { Mail, MessageCircle, Phone, Send, Sparkles } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from './Router';

export function Contact() {
  const { navigate } = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quotesCount, setQuotesCount] = useState(0);
  const [satisfaction, setSatisfaction] = useState(0);
  const [uptime, setUptime] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  // Animated counters
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Animate quotes counter
          const quotesTimer = setInterval(() => {
            setQuotesCount(prev => {
              if (prev >= 10000) {
                clearInterval(quotesTimer);
                return 10000;
              }
              return prev + 100;
            });
          }, 20);

          // Animate satisfaction counter
          const satisfactionTimer = setInterval(() => {
            setSatisfaction(prev => {
              if (prev >= 100) {
                clearInterval(satisfactionTimer);
                return 100;
              }
              return prev + 1;
            });
          }, 30);

          // Animate uptime counter
          const uptimeTimer = setInterval(() => {
            setUptime(prev => {
              if (prev >= 24) {
                clearInterval(uptimeTimer);
                return 24;
              }
              return prev + 1;
            });
          }, 50);

          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // EmailJS integration would go here
      // For now, we'll simulate the API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Thank you for your message! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', company: '', message: '' });
    } catch (error) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-[var(--quotekite-blue)] to-[var(--quotekite-blue-dark)] relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full blur-3xl"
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
          className="absolute bottom-20 right-20 w-24 h-24 bg-[var(--quotekite-orange)]/30 rounded-full blur-3xl"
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
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <MessageCircle className="w-4 h-4 text-[var(--quotekite-orange)]" />
            <span className="text-white font-medium">GET IN TOUCH</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to transform your quoting process?
          </h2>
          
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Get started today and see how QuoteKite can help you close more deals with professional quotes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Card className="bg-white/10 backdrop-blur-md border-0 shadow-2xl">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                    >
                      <label className="block text-white mb-2 font-medium">
                        Full Name *
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        required
                        className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-[var(--quotekite-orange)] focus:ring-[var(--quotekite-orange)]"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                    >
                      <label className="block text-white mb-2 font-medium">
                        Email Address *
                      </label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        required
                        className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-[var(--quotekite-orange)] focus:ring-[var(--quotekite-orange)]"
                      />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-white mb-2 font-medium">
                      Company Name
                    </label>
                    <Input
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="Your Company"
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-[var(--quotekite-orange)] focus:ring-[var(--quotekite-orange)]"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-white mb-2 font-medium">
                      Message *
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your project and how we can help..."
                      rows={5}
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:border-[var(--quotekite-orange)] focus:ring-[var(--quotekite-orange)] resize-none"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                  >
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[var(--quotekite-orange)] hover:bg-[var(--quotekite-orange-dark)] text-white py-3 text-lg font-medium group relative overflow-hidden"
                    >
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        initial={{ x: '-100%' }}
                        whileHover={{ x: '100%' }}
                        transition={{ duration: 0.5 }}
                      />
                      <span className="relative flex items-center justify-center space-x-2">
                        {isSubmitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            >
                              <Sparkles className="w-5 h-5" />
                            </motion.div>
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            <span>Send Message</span>
                          </>
                        )}
                      </span>
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>

          {/* CTA Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Quick Start CTA */}
            <motion.div
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-16 h-16 bg-[var(--quotekite-orange)] rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Start Creating Professional Quotes Today
              </h3>
              
              <p className="text-white/80 mb-6 leading-relaxed">
                Join thousands of contractors who are already using QuoteKite to win more business. 
                No credit card required for your free trial.
              </p>
              
              <Button 
                className="bg-white text-[var(--quotekite-blue)] hover:bg-gray-100 px-8 py-3 font-medium"
                onClick={() => navigate('trial')}
              >
                Try SmartScope Free
              </Button>
            </motion.div>

            {/* Contact Options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center group cursor-pointer"
                whileHover={{ scale: 1.05, y: -3 }}
                transition={{ duration: 0.3 }}
                onClick={() => window.location.href = 'mailto:hello@smartscope.com'}
              >
                <Mail className="w-8 h-8 text-[var(--quotekite-orange)] mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h4 className="text-white font-medium mb-2">Email Support</h4>
                <p className="text-white/70 text-sm">hello@smartscope.com</p>
              </motion.div>

              <motion.div
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center group cursor-pointer"
                whileHover={{ scale: 1.05, y: -3 }}
                transition={{ duration: 0.3 }}
                onClick={() => window.location.href = 'tel:1-800-SMARTSCOPE'}
              >
                <Phone className="w-8 h-8 text-[var(--quotekite-orange)] mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <h4 className="text-white font-medium mb-2">Phone Support</h4>
                <p className="text-white/70 text-sm">1-800-SMARTSCOPE</p>
              </motion.div>
            </div>

            {/* Stats with Animation */}
            <motion.div
              ref={statsRef}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <motion.div 
                    className="text-2xl font-bold text-[var(--quotekite-orange)]"
                    key={quotesCount}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {quotesCount.toLocaleString()}+
                  </motion.div>
                  <div className="text-white/80 text-sm">Quotes Created</div>
                </div>
                <div>
                  <motion.div 
                    className="text-2xl font-bold text-[var(--quotekite-orange)]"
                    key={satisfaction}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {satisfaction}%
                  </motion.div>
                  <div className="text-white/80 text-sm">Customer Satisfaction</div>
                </div>
                <div>
                  <motion.div 
                    className="text-2xl font-bold text-[var(--quotekite-orange)]"
                    key={uptime}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {uptime}/7
                  </motion.div>
                  <div className="text-white/80 text-sm">Support Available</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}