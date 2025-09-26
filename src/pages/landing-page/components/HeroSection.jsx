import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden">
      {/* Mandala Background SVG */}
      <div className="absolute inset-0 opacity-5">
        <svg
          className="w-full h-full object-cover"
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="400" cy="300" r="200" stroke="currentColor" strokeWidth="2" fill="none" />
          <circle cx="400" cy="300" r="150" stroke="currentColor" strokeWidth="1" fill="none" />
          <circle cx="400" cy="300" r="100" stroke="currentColor" strokeWidth="1" fill="none" />
          <circle cx="400" cy="300" r="50" stroke="currentColor" strokeWidth="1" fill="none" />
          {[...Array(8)]?.map((_, i) => (
            <line
              key={i}
              x1="400"
              y1="300"
              x2={400 + 200 * Math.cos((i * Math.PI) / 4)}
              y2={300 + 200 * Math.sin((i * Math.PI) / 4)}
              stroke="currentColor"
              strokeWidth="1"
            />
          ))}
          {[...Array(16)]?.map((_, i) => (
            <circle
              key={i}
              cx={400 + 150 * Math.cos((i * Math.PI) / 8)}
              cy={300 + 150 * Math.sin((i * Math.PI) / 8)}
              r="8"
              fill="currentColor"
              opacity="0.3"
            />
          ))}
        </svg>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Monetize Your
            <span className="text-primary block sm:inline sm:ml-4">
              Open Source
            </span>
            <span className="block">Contributions</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Join ProjX, the revolutionary platform connecting developers with funding opportunities. 
            Earn ProjX coins, build your reputation, and contribute to meaningful open-source projects 
            while getting rewarded for your skills.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link to="/authentication">
              <Button
                variant="default"
                size="lg"
                iconName="Github"
                iconPosition="left"
                className="w-full sm:w-auto px-8 py-4 text-lg font-semibold"
              >
                Sign Up with GitHub
              </Button>
            </Link>
            
            <Link to="/task-listing">
              <Button
                variant="outline"
                size="lg"
                iconName="Search"
                iconPosition="left"
                className="w-full sm:w-auto px-8 py-4 text-lg font-semibold"
              >
                Explore Tasks
              </Button>
            </Link>
          </div>

          {/* Secondary CTA */}
          <div className="mb-16">
            <button className="text-primary hover:text-primary/80 transition-spring font-medium inline-flex items-center space-x-2 group">
              <span>Learn More About ProjX</span>
              <Icon 
                name="ChevronDown" 
                size={20} 
                className="group-hover:translate-y-1 transition-transform duration-200" 
              />
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-primary">1,200+</div>
              <div className="text-sm text-muted-foreground">Active Contributors</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent">₹50L+</div>
              <div className="text-sm text-muted-foreground">Total Earnings</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-secondary">500+</div>
              <div className="text-sm text-muted-foreground">Completed Projects</div>
            </div>
          </div>
        </div>
      </div>
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-16 h-16 opacity-20">
        <svg viewBox="0 0 64 64" fill="none" className="w-full h-full text-accent">
          <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="1" />
          <circle cx="32" cy="32" r="10" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
      <div className="absolute bottom-20 right-10 w-12 h-12 opacity-20">
        <svg viewBox="0 0 48 48" fill="none" className="w-full h-full text-secondary">
          <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="24" r="15" stroke="currentColor" strokeWidth="1" />
          <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;