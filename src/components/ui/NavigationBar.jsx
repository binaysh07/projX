import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import UserProfileDropdown from './UserProfileDropdown';
import NotificationIndicator from './NotificationIndicator';

const NavigationBar = ({ userRole = 'contributor', isAuthenticated = true }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Optimized navigation: Only 4 tabs, last is Vision
  const navigationItems = [
    {
      label: 'Home',
      path: '/landing-page',
      icon: 'Home',
      tooltip: 'Back to landing page',
    },
    {
      label: 'Tasks',
      path: '/task-listing',
      icon: 'ListTodo',
      tooltip: 'Browse available tasks',
    },
    {
      label: 'About Us',
      path: '/about-us',
      icon: 'Users',
      tooltip: 'Learn more about ProjX',
    },
    {
      label: 'Vision',
      path: '/vision',
      icon: 'Eye',
      tooltip: 'Our vision and mission',
    },
  ];

  // All tabs visible for landing page
  const visibleItems = navigationItems;

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Always show navigation bar on landing page

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[1000] bg-card border-b border-border shadow-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link 
                to="/contributor-dashboard" 
                className="flex items-center space-x-2 transition-spring hover-scale focus-ring rounded-md p-1"
              >
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">P</span>
                </div>
                <span className="text-xl font-bold text-foreground">ProjX</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {visibleItems?.map((item) => (
                <Link
                  key={item?.path}
                  to={item?.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-spring hover-scale focus-ring ${
                    isActivePath(item?.path)
                      ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                  title={item?.tooltip}
                >
                  <Icon name={item?.icon} size={18} />
                  <span>{item?.label}</span>
                </Link>
              ))}
            </div>


            {/* Right Side - Desktop: Contribute Button */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href="https://github.com/your-org/projx" // Replace with actual repo or contribution page
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 rounded-md bg-accent text-accent-foreground font-semibold shadow transition hover:bg-accent/80 focus-ring"
                title="Contribute financially or enhance the app"
              >
                <Icon name="HeartHandshake" size={18} className="mr-2" />
                Contribute
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              <NotificationIndicator />
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-spring focus-ring"
                aria-label="Toggle mobile menu"
              >
                <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-16 z-[1020] bg-background/95 backdrop-blur-sm">
            <div className="bg-card border-b border-border shadow-modal">
              <div className="px-4 py-6 space-y-4">
                {visibleItems?.map((item) => (
                  <Link
                    key={item?.path}
                    to={item?.path}
                    onClick={closeMobileMenu}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium transition-spring hover-scale focus-ring ${
                      isActivePath(item?.path)
                        ? 'text-primary bg-primary/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`}
                  >
                    <Icon name={item?.icon} size={20} />
                    <span>{item?.label}</span>
                  </Link>
                ))}
                
                <div className="pt-4 border-t border-border">
                  <a
                    href="https://github.com/your-org/projx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full px-4 py-3 rounded-lg bg-accent text-accent-foreground font-semibold shadow transition hover:bg-accent/80 focus-ring"
                  >
                    <Icon name="HeartHandshake" size={20} className="mr-2" />
                    Contribute
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
      {/* Spacer to prevent content overlap */}
      <div className="h-16"></div>
    </>
  );
};

export default NavigationBar;