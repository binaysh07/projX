import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const FooterSection = () => {
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    platform: [
      { label: 'How it Works', href: '#how-it-works' },
      { label: 'Task Listing', href: '/task-listing' },
      { label: 'Contributor Dashboard', href: '/contributor-dashboard' },
      { label: 'Pricing', href: '#pricing' }
    ],
    community: [
      { label: 'Documentation', href: '#docs' },
      { label: 'API Reference', href: '#api' },
      { label: 'GitHub', href: 'https://github.com/projx' },
      { label: 'Discord Community', href: '#discord' }
    ],
    support: [
      { label: 'Help Center', href: '#help' },
      { label: 'Contact Us', href: '#contact' },
      { label: 'Bug Reports', href: '#bugs' },
      { label: 'Feature Requests', href: '#features' }
    ],
    legal: [
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Terms of Service', href: '#terms' },
      { label: 'Cookie Policy', href: '#cookies' },
      { label: 'Code of Conduct', href: '#conduct' }
    ]
  };

  const socialLinks = [
    { name: 'Github', icon: 'Github', href: 'https://github.com/projx' },
    { name: 'Twitter', icon: 'Twitter', href: 'https://twitter.com/projx' },
    { name: 'LinkedIn', icon: 'Linkedin', href: 'https://linkedin.com/company/projx' },
    { name: 'Discord', icon: 'MessageCircle', href: '#discord' }
  ];

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">P</span>
                </div>
                <span className="text-2xl font-bold text-card-foreground">ProjX</span>
              </div>
              
              <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
                Empowering open-source contributors worldwide with funding opportunities, 
                integrated development tools, and a thriving community ecosystem.
              </p>

              {/* Social Links */}
              <div className="flex space-x-4">
                {socialLinks?.map((social) => (
                  <a
                    key={social?.name}
                    href={social?.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-spring hover-scale focus-ring"
                    aria-label={social?.name}
                  >
                    <Icon name={social?.icon} size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Links Sections */}
            <div>
              <h3 className="font-semibold text-card-foreground mb-4">Platform</h3>
              <ul className="space-y-3">
                {footerLinks?.platform?.map((link) => (
                  <li key={link?.label}>
                    <Link
                      to={link?.href}
                      className="text-muted-foreground hover:text-card-foreground transition-spring"
                    >
                      {link?.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-card-foreground mb-4">Community</h3>
              <ul className="space-y-3">
                {footerLinks?.community?.map((link) => (
                  <li key={link?.label}>
                    <a
                      href={link?.href}
                      target={link?.href?.startsWith('http') ? '_blank' : '_self'}
                      rel={link?.href?.startsWith('http') ? 'noopener noreferrer' : ''}
                      className="text-muted-foreground hover:text-card-foreground transition-spring"
                    >
                      {link?.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-card-foreground mb-4">Support</h3>
              <ul className="space-y-3">
                {footerLinks?.support?.map((link) => (
                  <li key={link?.label}>
                    <a
                      href={link?.href}
                      className="text-muted-foreground hover:text-card-foreground transition-spring"
                    >
                      {link?.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="py-8 border-t border-border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-lg font-semibold text-card-foreground mb-2">
                Stay Updated
              </h3>
              <p className="text-muted-foreground">
                Get the latest updates on new features and opportunities.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button className="bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-spring hover-scale whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div className="text-sm text-muted-foreground mb-4 md:mb-0">
              © {currentYear} ProjX Platform. All rights reserved.
            </div>
            
            <div className="flex flex-wrap gap-6">
              {footerLinks?.legal?.map((link) => (
                <a
                  key={link?.label}
                  href={link?.href}
                  className="text-sm text-muted-foreground hover:text-card-foreground transition-spring"
                >
                  {link?.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;