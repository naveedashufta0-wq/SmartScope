'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Check, Zap, Crown, Building, Star } from 'lucide-react';
import { useRouter } from './Router';

export function Pricing() {
  const { navigate } = useRouter();
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: 'Starter',
      icon: Zap,
      monthlyPrice: 0,
      yearlyPrice: 0,
      description: 'Perfect for trying the platform',
      features: [
        '5 quotes per month',
        'Access to SmartScope AI',
        'PDF Export',
        'Basic templates',
        'Email support'
      ],
      buttonText: 'Sign Up Free',
      buttonVariant: 'outline' as const,
      popular: false,
      gradient: 'from-gray-500 to-gray-600'
    },
    {
      name: 'Pro Plan',
      icon: Crown,
      monthlyPrice: 29,
      yearlyPrice: 24,
      description: 'Best for individual contractors',
      features: [
        'Unlimited quotes/month',
        'Unlimited SmartScope AI uses',
        'Save & re-edit past quotes',
        'Photo upload',
        'Add photos & site notes',
        'Priority support'
      ],
      buttonText: 'Upgrade to Pro',
      buttonVariant: 'default' as const,
      popular: true,
      gradient: 'from-[var(--quotekite-orange)] to-[var(--quotekite-orange-dark)]'
    },
    {
      name: 'Enterprise Plan',
      icon: Building,
      monthlyPrice: 99,
      yearlyPrice: 82,
      description: 'Perfect for teams and agencies',
      features: [
        'Unlimited quotes',
        'Team accounts (up to 10 users)',
        'Shared quote templates',
        'Advanced branding & logo priority',
        'CRM & calendar integrations'
      ],
      buttonText: 'Upgrade to Enterprise',
      buttonVariant: 'outline' as const,
      popular: false,
      gradient: 'from-[var(--quotekite-blue)] to-[var(--quotekite-blue-dark)]'
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-br from-gray-50 to-white">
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
            className="inline-flex items-center space-x-2 bg-[var(--quotekite-blue)]/10 rounded-full px-4 py-2 mb-4"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Star className="w-4 h-4 text-[var(--quotekite-blue)]" />
            <span className="text-[var(--quotekite-blue)] font-medium">PLANS & PRICING</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--quotekite-blue)] mb-6">
            Simple, transparent pricing for contractors
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose the plan that fits your business needs. Start free and upgrade as you grow.
          </p>

          {/* Billing Toggle */}
          <motion.div
            className="inline-flex items-center bg-white rounded-lg p-1 shadow-md border"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <button
              onClick={() => setIsYearly(false)}
              className={`px-4 py-2 rounded-md font-medium transition-all duration-300 ${
                !isYearly 
                  ? 'bg-[var(--quotekite-blue)] text-white shadow-md' 
                  : 'text-gray-600 hover:text-[var(--quotekite-blue)]'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-4 py-2 rounded-md font-medium transition-all duration-300 relative ${
                isYearly 
                  ? 'bg-[var(--quotekite-blue)] text-white shadow-md' 
                  : 'text-gray-600 hover:text-[var(--quotekite-blue)]'
              }`}
            >
              Yearly
              <span className="absolute -top-2 -right-2 bg-[var(--quotekite-orange)] text-white text-xs px-2 py-1 rounded-full">
                Save 20%
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              {/* Popular Badge */}
              {plan.popular && (
                <motion.div
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                >
                  <div className="bg-gradient-to-r from-[var(--quotekite-orange)] to-[var(--quotekite-orange-dark)] text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                    Most Popular
                  </div>
                </motion.div>
              )}

              <Card className={`h-full relative overflow-hidden transition-all duration-500 ${
                plan.popular 
                  ? 'ring-2 ring-[var(--quotekite-orange)] shadow-2xl bg-white' 
                  : 'hover:shadow-xl bg-white/70 backdrop-blur-sm'
              }`}>
                {/* Background Gradient Effect */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />

                <CardHeader className="relative text-center pb-8">
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <plan.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  <CardTitle className="text-2xl font-bold text-[var(--quotekite-blue)] mb-2">
                    {plan.name}
                  </CardTitle>
                  
                  <CardDescription className="text-gray-600 mb-6">
                    {plan.description}
                  </CardDescription>

                  {/* Price */}
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-center">
                      <span className="text-5xl font-bold text-[var(--quotekite-blue)]">
                        ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-gray-600 ml-2">
                        {plan.monthlyPrice === 0 ? '' : '/month'}
                      </span>
                    </div>
                    {isYearly && plan.monthlyPrice > 0 && (
                      <div className="text-sm text-gray-500">
                        Billed annually (${(isYearly ? plan.yearlyPrice : plan.monthlyPrice) * 12}/year)
                      </div>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="relative">
                  {/* Features List */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.li
                        key={feature}
                        className="flex items-start space-x-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + featureIndex * 0.1 }}
                      >
                        <Check className="w-5 h-5 text-[var(--quotekite-orange)] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <Button
                    variant={plan.buttonVariant}
                    className={`w-full py-3 text-lg font-medium transition-all duration-300 ${
                      plan.buttonVariant === 'default'
                        ? 'bg-[var(--quotekite-orange)] hover:bg-[var(--quotekite-orange-dark)] text-white shadow-lg hover:shadow-xl'
                        : 'border-2 border-[var(--quotekite-blue)] text-[var(--quotekite-blue)] hover:bg-[var(--quotekite-blue)] hover:text-white'
                    }`}
                  >
                    {plan.buttonText}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <p className="text-gray-600">
            All plans include a 14-day free trial. No credit card required. Cancel anytime.
          </p>
        </motion.div>
      </div>
    </section>
  );
}