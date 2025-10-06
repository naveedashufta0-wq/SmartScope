'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Play, Pause, RotateCcw, Download, Share2, FileText, Calculator, Clock, CheckCircle } from 'lucide-react';
import { useRouter } from '../Router';

export function DemoPage() {
  const { goHome } = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const demoSteps = [
    {
      title: "Project Details Input",
      description: "Enter basic project information",
      content: "User inputs project name, client details, and basic requirements"
    },
    {
      title: "AI Analysis",
      description: "SmartScope analyzes requirements",
      content: "AI processes the information and suggests optimal solutions"
    },
    {
      title: "Quote Generation",
      description: "Professional quote is created",
      content: "Complete quote with itemized costs and timeline is generated"
    },
    {
      title: "Review & Send",
      description: "Final review and delivery",
      content: "Quote is reviewed, customized, and sent to client"
    }
  ];

  const sampleQuoteData = {
    projectName: "E-commerce Website Development",
    client: "TechCorp Solutions",
    totalAmount: "$15,750",
    timeline: "8-10 weeks",
    items: [
      { name: "UI/UX Design", amount: "$3,500", duration: "2 weeks" },
      { name: "Frontend Development", amount: "$6,250", duration: "4 weeks" },
      { name: "Backend Development", amount: "$4,500", duration: "3 weeks" },
      { name: "Testing & Deployment", amount: "$1,500", duration: "1 week" }
    ]
  };

  const handlePlayDemo = () => {
    setIsPlaying(true);
    // Simulate demo progression
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= demoSteps.length - 1) {
          setIsPlaying(false);
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 2000);
  };

  const resetDemo = () => {
    setIsPlaying(false);
    setCurrentStep(0);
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

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[var(--quotekite-blue)] mb-4">
              SmartScope Live Demo
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Watch how SmartScope transforms your project requirements into professional, 
              client-ready quotes in minutes, not hours.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Demo Controls */}
            <Card className="lg:order-2">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Play className="w-5 h-5" />
                  <span>Interactive Demo</span>
                </CardTitle>
                <CardDescription>
                  Experience the complete quote generation process
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex space-x-4">
                  <Button
                    onClick={handlePlayDemo}
                    disabled={isPlaying}
                    className="flex-1 bg-[var(--quotekite-orange)] hover:bg-[var(--quotekite-orange-dark)]"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-4 h-4 mr-2" />
                        Running Demo
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 mr-2" />
                        Start Demo
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={resetDemo}
                  >
                    <RotateCcw className="w-4 h-4" />
                  </Button>
                </div>

                {/* Progress Steps */}
                <div className="space-y-4">
                  {demoSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      className={`flex items-start space-x-3 p-3 rounded-lg transition-all ${
                        index <= currentStep
                          ? 'bg-[var(--quotekite-blue)]/10 border border-[var(--quotekite-blue)]/20'
                          : 'bg-gray-50'
                      }`}
                      animate={{
                        scale: index === currentStep ? 1.02 : 1,
                        opacity: index <= currentStep ? 1 : 0.6
                      }}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-medium ${
                        index < currentStep
                          ? 'bg-green-500 text-white'
                          : index === currentStep
                          ? 'bg-[var(--quotekite-orange)] text-white'
                          : 'bg-gray-300 text-gray-600'
                      }`}>
                        {index < currentStep ? (
                          <CheckCircle className="w-4 h-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{step.title}</h4>
                        <p className="text-sm text-gray-600">{step.description}</p>
                        {index === currentStep && isPlaying && (
                          <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-sm text-[var(--quotekite-blue)] mt-1"
                          >
                            {step.content}
                          </motion.p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Generated Quote Preview */}
            <Card className="lg:order-1">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <FileText className="w-5 h-5" />
                    <span>Generated Quote Preview</span>
                  </span>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <motion.div
                  className="space-y-6"
                  animate={{
                    opacity: currentStep >= 2 ? 1 : 0.3,
                    scale: currentStep >= 2 ? 1 : 0.95
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {/* Quote Header */}
                  <div className="border-b pb-4">
                    <h3 className="text-2xl font-bold text-[var(--quotekite-blue)]">
                      {sampleQuoteData.projectName}
                    </h3>
                    <p className="text-gray-600">For: {sampleQuoteData.client}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <div className="flex items-center space-x-1">
                        <Calculator className="w-4 h-4 text-[var(--quotekite-orange)]" />
                        <span className="font-medium">{sampleQuoteData.totalAmount}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-[var(--quotekite-orange)]" />
                        <span className="font-medium">{sampleQuoteData.timeline}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quote Items */}
                  <div className="space-y-3">
                    <h4 className="font-medium text-gray-900">Project Breakdown</h4>
                    {sampleQuoteData.items.map((item, index) => (
                      <motion.div
                        key={index}
                        className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{
                          opacity: currentStep >= 3 ? 1 : 0.5,
                          x: currentStep >= 3 ? 0 : -20
                        }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">{item.duration}</p>
                        </div>
                        <p className="font-bold text-[var(--quotekite-blue)]">{item.amount}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Quote Footer */}
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total Project Cost:</span>
                      <span className="text-[var(--quotekite-orange)]">{sampleQuoteData.totalAmount}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      Quote valid for 30 days. 50% deposit required to begin work.
                    </p>
                  </div>
                </motion.div>
              </CardContent>
            </Card>
          </div>

          {/* Key Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[var(--quotekite-orange)]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-[var(--quotekite-orange)]" />
                </div>
                <h3 className="font-medium mb-2">90% Time Savings</h3>
                <p className="text-sm text-gray-600">
                  Generate quotes in minutes instead of hours
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-[var(--quotekite-blue)]/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-[var(--quotekite-blue)]" />
                </div>
                <h3 className="font-medium mb-2">100% Professional</h3>
                <p className="text-sm text-gray-600">
                  AI-powered quotes that impress clients
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Calculator className="w-6 h-6 text-green-500" />
                </div>
                <h3 className="font-medium mb-2">Accurate Pricing</h3>
                <p className="text-sm text-gray-600">
                  Smart algorithms ensure competitive pricing
                </p>
              </CardContent>
            </Card>
          </div>

          {/* CTA Section */}
          <Card className="bg-gradient-to-r from-[var(--quotekite-blue)] to-[var(--quotekite-blue-light)] text-white">
            <CardContent className="p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Quoting Process?</h2>
              <p className="text-xl mb-6 opacity-90">
                Join thousands of businesses already using SmartScope to win more deals
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  className="bg-[var(--quotekite-orange)] hover:bg-[var(--quotekite-orange-dark)] text-white"
                  onClick={() => useRouter().navigate('trial')}
                >
                  Start Your Free Trial
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-gray-800 hover:bg-white hover:text-[var(--quotekite-blue)]"
                  onClick={() => useRouter().navigate('pricing')}
                >
                  View Pricing
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}