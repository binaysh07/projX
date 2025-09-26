import React from 'react';
import { Helmet } from 'react-helmet';
import HeroSection from './components/HeroSection';
import FeatureShowcase from './components/FeatureShowcase';
import StatisticsCounter from './components/StatisticsCounter';
import TestimonialsSection from './components/TestimonialsSection';
import FooterSection from './components/FooterSection';
import NavigationBar from '../../components/ui/NavigationBar';

const LandingPage = () => {
  return (
    <>
      <Helmet>
        <title>ProjX - Monetize Your Open Source Contributions</title>
        <meta 
          name="description" 
          content="Join ProjX, the revolutionary platform connecting developers with funding opportunities. Earn ProjX coins, build your reputation, and contribute to meaningful open-source projects while getting rewarded for your skills." 
        />
        <meta name="keywords" content="open source, developer funding, coding jobs, GitHub, programming, freelance, ProjX coins" />
        <meta property="og:title" content="ProjX - Monetize Your Open Source Contributions" />
        <meta property="og:description" content="Earn money from your open-source contributions. Join 1200+ developers earning through ProjX platform." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://projx.dev/landing-page" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ProjX - Monetize Your Open Source Contributions" />
        <meta name="twitter:description" content="Transform your coding skills into earnings with ProjX platform." />
        <link rel="canonical" href="https://projx.dev/landing-page" />
      </Helmet>

      {/* Navigation Bar (always visible, responsive) */}
      <NavigationBar userRole="guest" isAuthenticated={true} />
      <div className="min-h-screen bg-background">
        {/* Hero Section */}
        <HeroSection />

        {/* Feature Showcase */}
        <FeatureShowcase />

        {/* Statistics Counter */}
        <StatisticsCounter />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* Footer Section */}
        <FooterSection />
      </div>
    </>
  );
};

export default LandingPage;