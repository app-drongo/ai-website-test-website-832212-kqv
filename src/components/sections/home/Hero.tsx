'use client';

import React, { useState, useEffect } from 'react';
import { ChevronRight, Play, Star, Users, Zap } from 'lucide-react';

interface HeroConfig {
  title: string;
  subtitle: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  primaryCtaHref: string;
  secondaryCtaHref: string;
  videoUrl: string;
  stats: {
    users: string;
    rating: string;
    features: string;
  };
}

export default function Hero() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [currentWord, setCurrentWord] = useState(0);

  const config: HeroConfig = {
    title: 'Revolutionary Tech Solutions',
    subtitle: 'Built for the Future',
    description:
      'Transform your business with cutting-edge technology. Our platform delivers unmatched performance, security, and scalability to drive your success forward.',
    primaryCta: 'Get Started Free',
    secondaryCta: 'Watch Demo',
    primaryCtaHref: '#pricing',
    secondaryCtaHref: '#demo',
    videoUrl: 'https://example.com/demo-video',
    stats: {
      users: '50K+',
      rating: '4.9',
      features: '200+',
    },
  };

  const animatedWords = ['Revolutionary', 'Innovative', 'Powerful', 'Advanced'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord(prev => (prev + 1) % animatedWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.05),transparent_50%)]" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between min-h-screen py-20">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left mb-12 lg:mb-0 lg:pr-12">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-8 group hover:bg-primary/20 transition-all duration-300">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary" data-editable="badge">
                New: AI-Powered Features
              </span>
              <ChevronRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform duration-300" />
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-6 leading-tight">
              <span className="inline-block overflow-hidden">
                <span
                  className="inline-block transition-all duration-500 ease-in-out text-primary"
                  style={{
                    transform: `translateY(${currentWord * -100}%)`,
                  }}
                >
                  {animatedWords.map((word, index) => (
                    <span key={word} className="block" data-editable={`animatedWord${index}`}>
                      {word}
                    </span>
                  ))}
                </span>
              </span>
              <br />
              <span data-editable="title">{config.title.split(' ').slice(1).join(' ')}</span>
            </h1>

            {/* Subtitle */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-muted-foreground mb-6">
              <span data-editable="subtitle">{config.subtitle}</span>
            </h2>

            {/* Description */}
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <button
                onClick={() => scrollToSection(config.primaryCtaHref)}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                className="group bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary/90 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-primary/25 flex items-center justify-center gap-2"
              >
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>

              <button
                onClick={handleVideoPlay}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="group bg-secondary text-secondary-foreground px-8 py-4 rounded-lg font-semibold text-lg hover:bg-secondary/80 transition-all duration-300 border border-border hover:border-primary/30 flex items-center justify-center gap-2"
              >
                <Play className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
                <span data-editable="secondaryCta">{config.secondaryCta}</span>
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1 mb-1">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="text-2xl font-bold text-foreground" data-editable="statsUsers">
                    {config.stats.users}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">Active Users</span>
              </div>

              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1 mb-1">
                  <Star className="w-5 h-5 text-primary fill-primary" />
                  <span className="text-2xl font-bold text-foreground" data-editable="statsRating">
                    {config.stats.rating}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">User Rating</span>
              </div>

              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1 mb-1">
                  <Zap className="w-5 h-5 text-primary" />
                  <span
                    className="text-2xl font-bold text-foreground"
                    data-editable="statsFeatures"
                  >
                    {config.stats.features}
                  </span>
                </div>
                <span className="text-sm text-muted-foreground">Features</span>
              </div>
            </div>
          </div>

          {/* Right Content - Visual Element */}
          <div className="flex-1 max-w-lg lg:max-w-none">
            <div className="relative">
              {/* Main Visual Container */}
              <div className="relative bg-card border border-border rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500 transform hover:scale-105">
                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <Zap className="w-6 h-6" />
                </div>

                <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground w-16 h-16 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                  <Star className="w-8 h-8 fill-current" />
                </div>

                {/* Video Placeholder / Demo Area */}
                <div
                  className="aspect-video bg-muted rounded-lg mb-6 relative overflow-hidden group cursor-pointer"
                  onClick={handleVideoPlay}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <div className="bg-background/90 backdrop-blur-sm rounded-full p-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Play className="w-12 h-12 text-primary" />
                    </div>
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Feature Highlights */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg border border-primary/10">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <span className="text-sm font-medium text-foreground">Real-time Analytics</span>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-accent/5 rounded-lg border border-accent/10">
                    <div
                      className="w-2 h-2 bg-accent rounded-full animate-pulse"
                      style={{ animationDelay: '0.5s' }}
                    />
                    <span className="text-sm font-medium text-foreground">Advanced Security</span>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-secondary/5 rounded-lg border border-secondary/10">
                    <div
                      className="w-2 h-2 bg-secondary rounded-full animate-pulse"
                      style={{ animationDelay: '1s' }}
                    />
                    <span className="text-sm font-medium text-foreground">Cloud Integration</span>
                  </div>
                </div>
              </div>

              {/* Background Decorative Elements */}
              <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
              <div className="absolute -z-10 top-1/4 right-1/4 w-48 h-48 bg-accent/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
          <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}
