'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ArrowLeft, CheckCircle, Star, Zap, Shield, Users, ArrowRight } from 'lucide-react';
import { useRouter } from '../Router';

export function TrialPage() {
  const { goHome } = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  const features = [
    {
      icon: <Zap className="w-5 h-5" />,
      title: "AI-Powered Quote Generation",
      description: "Generate professional quotes in under 2 minutes"
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Secure & Compliant",
      description: "Enterprise-grade security for your business data"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Team Collaboration",
      description: "Work together with your team on quotes and proposals"
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      company: "DesignPro Agency",
      rating: 5,
      text: "SmartScope cut our quote preparation time by 80%. Our clients love the professional presentation."
    },
    {
      name: "Michael Rodriguez",
      company: "TechBuild Solutions",
      rating: 5,
      text: "The AI suggestions have helped us price our projects more competitively while maintaining profitability."
    },
    {
      name: "Emily Johnson",
      company: "Creative Studios Inc",
      rating: 5,
      text: "Game-changer for our agency. We're closing more deals with faster, more accurate quotes."
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      // Handle final submission
      console.log('Trial signup completed');
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input id="firstName" placeholder="John" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input id="lastName" placeholder="Doe" required />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Business Email *</Label>
              <Input id="email" type="email" placeholder="john@company.com" required />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="company">Company Name *</Label>
              <Input id="company" placeholder="Your Company Inc." required />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="consulting">Consulting</SelectItem>
                  <SelectItem value="agency">Creative Agency</SelectItem>
                  <SelectItem value="construction">Construction</SelectItem>
                  <SelectItem value="manufacturing">Manufacturing</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button type="submit" className="w-full bg-[var(--quotekite-orange)] hover:bg-[var(--quotekite-orange-dark)]">
              Continue
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>
        );
      
      case 2:
        return (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="teamSize">Team Size</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="How many people will use SmartScope?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Just me</SelectItem>
                  <SelectItem value="2-5">2-5 people</SelectItem>
                  <SelectItem value="6-10">6-10 people</SelectItem>
                  <SelectItem value="11-25">11-25 people</SelectItem>
                  <SelectItem value="26+">26+ people</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="quotesPerMonth">Quotes per Month</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="How many quotes do you create monthly?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-10">1-10 quotes</SelectItem>
                  <SelectItem value="11-25">11-25 quotes</SelectItem>
                  <SelectItem value="26-50">26-50 quotes</SelectItem>
                  <SelectItem value="51-100">51-100 quotes</SelectItem>
                  <SelectItem value="100+">100+ quotes</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="currentTool">Current Quoting Method</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="How do you currently create quotes?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="excel">Excel/Google Sheets</SelectItem>
                  <SelectItem value="word">Word/Google Docs</SelectItem>
                  <SelectItem value="manual">Manual/Handwritten</SelectItem>
                  <SelectItem value="other-software">Other Software</SelectItem>
                  <SelectItem value="none">No formal process</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="painPoints">Biggest Challenge (Optional)</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="What's your biggest quoting challenge?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="time">Takes too much time</SelectItem>
                  <SelectItem value="accuracy">Pricing accuracy</SelectItem>
                  <SelectItem value="professional">Unprofessional appearance</SelectItem>
                  <SelectItem value="tracking">Hard to track quotes</SelectItem>
                  <SelectItem value="collaboration">Team collaboration</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <Button type="submit" className="w-full bg-[var(--quotekite-orange)] hover:bg-[var(--quotekite-orange-dark)]">
              Continue
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>
        );
      
      case 3:
        return (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-[var(--quotekite-blue)] mb-2">
                Welcome to SmartScope!
              </h3>
              <p className="text-gray-600">
                Your free trial is ready. We've sent setup instructions to your email.
              </p>
            </div>
            
            <div className="bg-[var(--quotekite-blue)]/5 p-6 rounded-lg text-left">
              <h4 className="font-medium mb-3">What's Next?</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Check your email for login credentials</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Complete the 5-minute setup wizard</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Create your first AI-powered quote</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Schedule a free onboarding call (optional)</span>
                </li>
              </ul>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="flex-1 bg-[var(--quotekite-orange)] hover:bg-[var(--quotekite-orange-dark)]">
                Launch SmartScope
              </Button>
              <Button variant="outline" className="flex-1">
                Schedule Onboarding
              </Button>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Button
            variant="ghost"
            onClick={goHome}
            className="mb-6 hover:bg-gray-200"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-[var(--quotekite-blue)] mb-4">
                Start Your Free 14-Day Trial
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Experience the power of AI-driven quote generation. No credit card required.
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex items-center justify-center space-x-4 mb-4">
                {[1, 2, 3].map((step) => (
                  <div key={step} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step <= currentStep
                        ? 'bg-[var(--quotekite-orange)] text-white'
                        : 'bg-gray-200 text-gray-600'
                    }`}>
                      {step < currentStep ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        step
                      )}
                    </div>
                    {step < 3 && (
                      <div className={`w-12 h-0.5 mx-2 ${
                        step < currentStep ? 'bg-[var(--quotekite-orange)]' : 'bg-gray-200'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
              <div className="text-center text-sm text-gray-600">
                Step {currentStep} of 3
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>
                      {currentStep === 1 && "Let's Get Started"}
                      {currentStep === 2 && "Tell Us About Your Business"}
                      {currentStep === 3 && "You're All Set!"}
                    </CardTitle>
                    <CardDescription>
                      {currentStep === 1 && "Enter your basic information to create your account"}
                      {currentStep === 2 && "Help us customize SmartScope for your needs"}
                      {currentStep === 3 && "Your free trial is ready to use"}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {renderStep()}
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Trial Benefits */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">14-Day Free Trial Includes:</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {features.map((feature, index) => (
                      <div key={index} className="flex space-x-3">
                        <div className="w-8 h-8 bg-[var(--quotekite-orange)]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          {feature.icon}
                        </div>
                        <div>
                          <h4 className="font-medium text-sm">{feature.title}</h4>
                          <p className="text-xs text-gray-600">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Testimonial */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex space-x-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <blockquote className="text-sm text-gray-600 mb-3">
                      "{testimonials[0].text}"
                    </blockquote>
                    <div className="text-xs">
                      <div className="font-medium">{testimonials[0].name}</div>
                      <div className="text-gray-500">{testimonials[0].company}</div>
                    </div>
                  </CardContent>
                </Card>

                {/* Trust Indicators */}
                <Card>
                  <CardContent className="p-6 text-center">
                    <div className="space-y-3">
                      <div className="flex items-center justify-center space-x-2">
                        <Shield className="w-5 h-5 text-green-500" />
                        <span className="text-sm font-medium">SOC 2 Compliant</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-sm font-medium">GDPR Ready</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        <Zap className="w-5 h-5 text-green-500" />
                        <span className="text-sm font-medium">99.9% Uptime</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}