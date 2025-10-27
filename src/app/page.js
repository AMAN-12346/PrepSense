'use client';
import React, { useState, useEffect } from 'react';
import QRCode from 'react-qr-code';
import {
  Brain,
  Heart,
  BookOpen,
  MapPin,
  Menu,
  X,
  Play,
  CheckCircle,
  Users,
  Award,
  Globe,
  TrendingUp,
  Target,
  Zap,
  Shield,
  Smartphone,
  Download,
  Star,
} from 'lucide-react';

export default function PrepSenseHomepage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY > 400) {
        setStatsVisible(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Brain className='w-8 h-8' />,
      title: 'AI Personalization',
      description:
        'Adaptive learning paths that evolve with your progress, strengths, and learning style for maximum efficiency.',
    },
    {
      icon: <Heart className='w-8 h-8' />,
      title: 'Mental Wellness',
      description:
        'AI-powered stress detection and wellness-integrated study plans to keep you motivated and balanced.',
    },
    {
      icon: <BookOpen className='w-8 h-8' />,
      title: 'All Exams Covered',
      description:
        'Comprehensive coverage for Police, Banking, SSC, UPSC, Defence, and engineering placement exams.',
    },
    {
      icon: <MapPin className='w-8 h-8' />,
      title: 'Location Smart',
      description:
        'Regional language support and location-based learning resources tailored for Indian students.',
    },
  ];

  const uniqueFeatures = [
    {
      icon: <Heart className='w-12 h-12 text-teal-600' />,
      title: 'Mental Health First',
      description: 'Only platform monitoring stress levels and suggesting wellness breaks',
      bgGradient: 'from-blue-50 to-teal-50',
    },
    {
      icon: <Brain className='w-12 h-12 text-teal-600' />,
      title: 'Voice-First Learning',
      description: 'Study while commuting with our AI voice companion',
      bgGradient: 'from-slate-50 to-blue-50',
    },
    {
      icon: <MapPin className='w-12 h-12 text-teal-600' />,
      title: 'Regional Intelligence',
      description: 'Content adapted for your location and language preferences',
      bgGradient: 'from-teal-50 to-slate-50',
    },
  ];

  const processSteps = [
    {
      icon: <Target className='w-6 h-6' />,
      title: 'AI Assessment',
      description:
        'Take a quick test. Our AI analyzes your strengths, weaknesses, and learning style.',
    },
    {
      icon: <Zap className='w-6 h-6' />,
      title: 'Custom Plan',
      description:
        'Get a personalized study roadmap tailored to your goals and pace.',
    },
    {
      icon: <TrendingUp className='w-6 h-6' />,
      title: 'Smart Practice',
      description:
        'Practice with AI-curated questions that adapt to boost weak areas.',
    },
    {
      icon: <Award className='w-6 h-6' />,
      title: 'Ace Your Exam',
      description:
        'Track progress, stay motivated, and succeed with confidence.',
    },
  ];

  const stats = [
    {
      value: '50,000+',
      label: 'Students Prepared',
      icon: <Users className='w-6 h-6' />,
    },
    {
      value: '95%',
      label: 'Success Rate',
      icon: <Award className='w-6 h-6' />,
    },
    {
      value: '500+',
      label: 'Exam Categories',
      icon: <BookOpen className='w-6 h-6' />,
    },
    { value: '12+', label: 'Languages', icon: <Globe className='w-6 h-6' /> },
  ];

  const Counter = ({ end, suffix = '' }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
      if (!statsVisible) return;

      const duration = 2000;
      const steps = 60;
      const increment = end / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }, [statsVisible, end]);

    return (
      <span>
        {count}
        {suffix}
      </span>
    );
  };

  return (
    <div className='min-h-screen bg-slate-50 font-sans'>
      {/* Floating App Download Button - Mobile */}
      <div className='fixed bottom-4 right-4 z-40 lg:hidden'>
        <button className='bg-blue-900 text-white p-4 rounded-full shadow-2xl hover:bg-blue-800 hover:scale-110 transition-all duration-300'>
          <Smartphone className='w-6 h-6' />
        </button>
      </div>

      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md' : 'bg-transparent'
        }`}
      >
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='flex justify-between items-center h-16 sm:h-20'>
            {/* Logo */}
            <div className='flex items-center'>
              <div className='flex items-center space-x-2'>
                <div className='w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-900 to-teal-500 rounded-lg flex items-center justify-center'>
                  <Brain className='w-5 h-5 sm:w-6 sm:h-6 text-white' />
                </div>
                <span className='text-xl sm:text-2xl font-bold text-blue-900'>
                  PrepSense<span className='text-teal-500'>.ai</span>
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className='hidden md:flex items-center space-x-8'>
              <a
                href='#features'
                className='text-gray-700 hover:text-blue-900 transition-colors font-medium'
              >
                Features
              </a>
              <a
                href='#download'
                className='text-gray-700 hover:text-blue-900 transition-colors font-medium'
              >
                Download App
              </a>
              <button className='bg-blue-900 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-800 transition-all hover:shadow-lg'>
                Get Started
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className='md:hidden p-2 text-gray-700'
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className='w-6 h-6' />
              ) : (
                <Menu className='w-6 h-6' />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className='md:hidden bg-white border-t border-gray-200 shadow-lg'>
            <div className='px-4 py-4 space-y-3'>
              <a
                href='#features'
                className='block py-2 text-gray-700 hover:text-blue-900 font-medium'
              >
                Features
              </a>
              <a
                href='#download'
                className='block py-2 text-gray-700 hover:text-blue-900 font-medium'
              >
                Download App
              </a>
              <button className='w-full bg-blue-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors'>
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className='relative pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden'>
        <div className='absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-teal-50 -z-10'></div>

        <div className='max-w-7xl mx-auto'>
          <div className='grid lg:grid-cols-2 gap-12 lg:gap-16 items-center'>
            {/* Left Content */}
            <div className='space-y-6 sm:space-y-8 text-center lg:text-left'>
              <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight'>
                Master Any Exam with AI That{' '}
                <span className='text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-teal-500'>
                  Understands You
                </span>
              </h1>

              <p className='text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0'>
                India's first exam prep platform combining AI personalization
                with mental wellness for guaranteed success.
              </p>

              {/* CTAs */}
              <div className='flex flex-col sm:flex-row gap-4 justify-center lg:justify-start'>
                <button className='bg-blue-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-800 transition-all hover:shadow-xl flex items-center justify-center space-x-2'>
                  <span>Start Free Trial</span>
                  <CheckCircle className='w-5 h-5' />
                </button>
                <button className='border-2 border-blue-900 text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all flex items-center justify-center space-x-2'>
                  <Play className='w-5 h-5' />
                  <span>Watch Demo</span>
                </button>
              </div>
            </div>

            {/* Right Content - QR Code & Illustration */}
            <div className='relative flex justify-center lg:justify-end'>
              <div className='relative bg-white w-96 rounded-2xl shadow-2xl p-8 border border-gray-100 max-w-md'>
                <div className='text-center space-y-4'>
                  <h3 className='text-2xl font-bold text-gray-900'>
                    Scan to Download
                  </h3>
                  <p className='text-gray-600'>Get the PrepSense Mobile App</p>

                  {/* Real QR Code */}
                  <div className='bg-white p-4 rounded-xl border-2 border-gray-200 inline-block'>
                    <QRCode 
                      value="https://prepsense.ai/app"
                      size={192}
                      style={{ height: "auto", maxWidth: "100%", width: "100%" }}
                      fgColor="#1e3a8a"
                      bgColor="#ffffff"
                    />
                  </div>

                  {/* App Store Badges */}
                  <div className='flex flex-col sm:flex-row gap-3 justify-center pt-4'>
                    <div className='bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 cursor-pointer hover:bg-gray-800 transition-colors'>
                      <div className='text-left'>
                        <div className='text-xs'>Download on the</div>
                        <div className='text-sm font-semibold'>App Store</div>
                      </div>
                    </div>
                    <div className='bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 cursor-pointer hover:bg-gray-800 transition-colors'>
                      <div className='text-left'>
                        <div className='text-xs'>GET IT ON</div>
                        <div className='text-sm font-semibold'>Google Play</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className='absolute -top-4 -right-4 w-24 h-24 bg-orange-500 rounded-full opacity-10 blur-2xl'></div>
                <div className='absolute -bottom-4 -left-4 w-32 h-32 bg-teal-500 rounded-full opacity-10 blur-2xl'></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Download Focus Section */}
      <section id='download' className='py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900 to-teal-600'>
        <div className='max-w-4xl mx-auto text-center'>
          <div className='bg-white rounded-2xl p-8 shadow-2xl'>
            <h2 className='text-2xl sm:text-3xl font-bold text-gray-900 mb-4'>
              Get PrepSense.ai Mobile App
            </h2>
            <p className='text-gray-600 mb-6'>
              Access AI-powered personalization, mental wellness features, and offline study mode
            </p>
            
            <div className='flex flex-col lg:flex-row items-center justify-center gap-8'>
              {/* QR Code */}
              <div className='text-center'>
                <div className='bg-white p-4 rounded-xl border-2 border-gray-200 inline-block mb-4'>
                  <QRCode 
                    value="https://prepsense.ai/app"
                    size={150}
                    fgColor="#1e3a8a"
                  />
                </div>
                <p className='text-sm text-gray-600 font-medium'>Scan to Download</p>
              </div>
              
              {/* Benefits */}
              <div className='grid grid-cols-2 gap-4 text-left'>
                <div className='flex items-center space-x-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span className='text-sm text-black text-bold'>Offline Study Mode</span>
                </div>
                <div className='flex items-center space-x-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span className='text-sm  text-black text-bold'>AI Voice Learning</span>
                </div>
                <div className='flex items-center space-x-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span className='text-sm  text-black text-bold'>Wellness Tracking</span>
                </div>
                <div className='flex items-center space-x-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span className='text-sm  text-black text-bold'>Location Smart</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className='py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900 to-teal-600'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-8'>
            {stats.map((stat, index) => (
              <div key={index} className='text-center space-y-2'>
                <div className='flex justify-center text-white opacity-80'>
                  {stat.icon}
                </div>
                <div className='text-3xl sm:text-4xl font-bold text-white'>
                  {statsVisible ? (
                    stat.value.includes('%') ? (
                      <>
                        <Counter end={95} />
                        {stat.value.slice(-1)}
                      </>
                    ) : stat.value.includes('+') ? (
                      <>
                        <Counter
                          end={parseInt(stat.value.replace(/[^0-9]/g, ''))}
                        />
                        {stat.value.includes('000') ? ',000+' : '+'}
                      </>
                    ) : (
                      <>
                        <Counter
                          end={parseInt(stat.value.replace(/[^0-9]/g, ''))}
                        />
                        {stat.value.slice(-1)}
                      </>
                    )
                  ) : (
                    '0'
                  )}
                </div>
                <div className='text-white opacity-90 font-medium'>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Unique Differentiators */}
      <section className='py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white'>
        <div className='max-w-7xl mx-auto text-center'>
          <h2 className='text-3xl sm:text-4xl font-bold text-gray-900 mb-4'>
            What Makes Us{' '}
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-teal-500'>
              Different?
            </span>
          </h2>
          <p className='text-xl text-gray-600 mb-12'>
            Features no other exam prep platform offers
          </p>
          {/*  */}
          <div className='grid md:grid-cols-3 gap-8'>
            {uniqueFeatures.map((feature, index) => (
              <div key={index} className={`bg-gradient-to-br ${feature.bgGradient} text-black text-bold rounded-2xl p-8 hover:scale-105 transition-transform duration-300 `}>
                <div className='mx-auto mb-4 flex justify-center'>
                  {feature.icon}
                </div>
                <h3 className='text-xl font-bold mb-3'>{feature.title}</h3>
                <p className='text-gray-600'>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Your Path to Success Section */}
      <section className='py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-slate-50'>
        <div className='max-w-7xl mx-auto'>
          <div className='text-center space-y-4 mb-12 sm:mb-16'>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900'>
              Your Path to{' '}
              <span className='text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-teal-500'>
                Success
              </span>
            </h2>
            <p className='text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto'>
              Simple 4-step process to ace any exam
            </p>
          </div>

          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8'>
            {processSteps.map((step, index) => (
              <div
                key={index}
                className='bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300'
              >
                <div className='w-12 h-12 bg-gradient-to-br from-blue-900 to-teal-500 rounded-lg flex items-center justify-center text-white mb-4'>
                  {step.icon}
                </div>
                <h3 className='text-lg font-bold text-gray-900 mb-2'>
                  {step.title}
                </h3>
                <p className='text-gray-600 text-sm leading-relaxed'>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id='features'
        className='py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-blue-50'
      >
        <div className='max-w-7xl mx-auto'>
          <div className='text-center space-y-4 mb-12 sm:mb-16'>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900'>
              Why Choose PrepSense.ai?
            </h2>
            <p className='text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto'>
              Experience the future of exam preparation with features designed
              for your success
            </p>
          </div>

          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8'>
            {features.map((feature, index) => (
              <div
                key={index}
                className='group bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer'
              >
                <div className='w-16 h-16 bg-gradient-to-br from-blue-900 to-teal-500 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform'>
                  {feature.icon}
                </div>
                <h3 className='text-xl font-bold text-gray-900 mb-3'>
                  {feature.title}
                </h3>
                <p className='text-gray-600 leading-relaxed'>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8'>
            <div>
              <div className='flex items-center space-x-2 mb-4'>
                <div className='w-8 h-8 bg-gradient-to-br from-blue-900 to-teal-500 rounded-lg flex items-center justify-center'>
                  <Brain className='w-5 h-5 text-white' />
                </div>
                <span className='text-xl font-bold text-white'>
                  PrepSense<span className='text-teal-500'>.ai</span>
                </span>
              </div>
              <p className='text-sm text-gray-400'>
                Empowering Indian students with AI-powered exam preparation and
                mental wellness support.
              </p>
            </div>
            <div>
              <h4 className='font-semibold text-white mb-4'>Product</h4>
              <ul className='space-y-2 text-sm'>
                <li>
                  <a href='#' className='hover:text-teal-400 transition-colors'>
                    Features
                  </a>
                </li>
                <li>
                  <a href='#' className='hover:text-teal-400 transition-colors'>
                    Pricing
                  </a>
                </li>
                <li>
                  <a href='#' className='hover:text-teal-400 transition-colors'>
                    Exams Covered
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className='font-semibold text-white mb-4'>Company</h4>
              <ul className='space-y-2 text-sm'>
                <li>
                  <a href='#' className='hover:text-teal-400 transition-colors'>
                    About Us
                  </a>
                </li>
                <li>
                  <a href='#' className='hover:text-teal-400 transition-colors'>
                    Contact
                  </a>
                </li>
                <li>
                  <a href='#' className='hover:text-teal-400 transition-colors'>
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className='font-semibold text-white mb-4'>Legal</h4>
              <ul className='space-y-2 text-sm'>
                <li>
                  <a href='#' className='hover:text-teal-400 transition-colors'>
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href='#' className='hover:text-teal-400 transition-colors'>
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href='#' className='hover:text-teal-400 transition-colors'>
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className='border-t border-gray-800 pt-8 text-center'>
            <p className='text-sm'>
              Made with ❤️ for Indian Students | © 2025 PrepSense.ai. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// 