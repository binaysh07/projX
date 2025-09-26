import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import AuthenticationHeader from './components/AuthenticationHeader';
import AuthenticationForm from './components/AuthenticationForm';
// import SocialProofSection from './components/SocialProofSection';
import MandalaBackground from './components/MandalaBackground';

const Authentication = () => {
  const [authMode, setAuthMode] = useState('login');
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('projx-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const handleModeChange = (newMode) => {
    setAuthMode(newMode);
  };

  const pageTitle = authMode === 'login' ?'Sign In - ProjX Platform' :'Join ProjX - Start Earning from Open Source';

  const pageDescription = authMode === 'login' ?'Sign in to ProjX to continue your open-source contribution journey and access your earnings dashboard.' :'Join ProjX platform to monetize your coding skills through open-source contributions and collaborative development.';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
      </Helmet>
      <div className="min-h-screen bg-background flex flex-col">
        {/* Header */}
        <AuthenticationHeader />

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center relative">
          {/* Background Elements */}
          <MandalaBackground />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Professional Nepali Theme Illustration (only on md+) */}
              <div className="hidden md:flex items-center justify-center h-full">
                <svg width="360" height="340" viewBox="0 0 360 340" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-md drop-shadow-2xl">
                  <defs>
                    <linearGradient id="mountainGrad" x1="0" y1="200" x2="360" y2="340" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#e0e7ef" />
                      <stop offset="1" stopColor="#b6d0e2" />
                    </linearGradient>
                    <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="340" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#f8fafc" />
                      <stop offset="1" stopColor="#e0e7ef" />
                    </linearGradient>
                  </defs>
                  {/* Sky background */}
                  <rect width="360" height="340" fill="url(#skyGrad)" />
                  {/* Sun */}
                  <circle cx="280" cy="70" r="32" fill="#fde68a" fillOpacity="0.7" />
                  {/* Mandala accent */}
                  <circle cx="80" cy="80" r="48" fill="none" stroke="#fbbf24" strokeWidth="2" />
                  {[...Array(12)].map((_,i)=>(
                    <line key={i} x1="80" y1="80" x2={80+48*Math.cos((i*Math.PI)/6)} y2={80+48*Math.sin((i*Math.PI)/6)} stroke="#fbbf24" strokeWidth="1" />
                  ))}
                  {/* Mountains */}
                  <polygon points="0,340 60,220 120,340" fill="url(#mountainGrad)" />
                  <polygon points="80,340 180,180 280,340" fill="#b6d0e2" />
                  <polygon points="200,340 300,220 360,340" fill="#a7f3d0" />
                  {/* Temple (Swayambhunath style) */}
                  <ellipse cx="180" cy="250" rx="38" ry="12" fill="#fbbf24" />
                  <rect x="160" y="210" width="40" height="40" rx="8" fill="#fff" stroke="#b45309" strokeWidth="2" />
                  <polygon points="155,210 180,185 205,210" fill="#f59e42" stroke="#b45309" strokeWidth="2" />
                  <rect x="172" y="235" width="16" height="15" rx="3" fill="#fbbf24" stroke="#b45309" strokeWidth="1" />
                  {/* Prayer flags */}
                  <polyline points="120,180 180,150 240,180" fill="none" stroke="#f87171" strokeWidth="2" />
                  <circle cx="180" cy="150" r="4" fill="#f87171" />
                  <circle cx="120" cy="180" r="3" fill="#fbbf24" />
                  <circle cx="240" cy="180" r="3" fill="#34d399" />
                </svg>
              </div>

              {/* Authentication Form */}
              <div className="flex items-center justify-center w-full">
                <div className="bg-card rounded-2xl p-8 border border-border shadow-modal w-full max-w-md overflow-visible">
                  <AuthenticationForm 
                    mode={authMode} 
                    onModeChange={handleModeChange}
                  />
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="relative z-10 bg-card border-t border-border mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-6 h-6 bg-primary rounded-md flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm">P</span>
                  </div>
                  <span className="text-lg font-bold text-foreground">ProjX</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  Empowering open-source contributors with funding opportunities and collaborative development tools.
                </p>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">Platform</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>How it Works</li>
                  <li>Security</li>
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">Support</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Help Center</li>
                  <li>Contact Us</li>
                  <li>Community</li>
                  <li>Developer API</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-center text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} ProjX Platform. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Authentication;