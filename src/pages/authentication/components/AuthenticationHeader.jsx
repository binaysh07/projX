import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const AuthenticationHeader = () => {
  return (
    <header className="w-full bg-card border-b border-border shadow-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link 
            to="/landing-page" 
            className="flex items-center space-x-2 transition-spring hover-scale focus-ring rounded-md p-1"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">P</span>
            </div>
            <span className="text-xl font-bold text-foreground">ProjX</span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              to="/landing-page"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
            >
              Home
            </Link>
            <Link
              to="/task-listing"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-medium"
            >
              Browse Tasks
            </Link>
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Icon name="Shield" size={16} className="text-success" />
              <span className="text-sm">Secure Platform</span>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Link
              to="/landing-page"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon name="ArrowLeft" size={20} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AuthenticationHeader;