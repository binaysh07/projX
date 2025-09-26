import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureShowcase = () => {
  const features = [
    {
      id: 1,
      icon: 'Coins',
      title: 'Earn ProjX Coins',
      description: 'Get rewarded with ProjX coins for every contribution you make. Complete tasks, solve issues, and build your earning potential.',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      id: 2,
      icon: 'Code',
      title: 'Integrated Development Environment',
      description: 'Code directly in your browser with our Monaco-powered IDE. Test, run, and submit your solutions without leaving the platform.',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 3,
      icon: 'Users',
      title: 'Community Support',
      description: 'Connect with fellow developers, get help through our Q&A forum, and participate in collaborative coding sessions.',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    },
    {
      id: 4,
      icon: 'TrendingUp',
      title: 'Build Your Reputation',
      description: 'Earn respect points and build a strong developer profile. Showcase your skills and attract better opportunities.',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      id: 5,
      icon: 'ShoppingCart',
      title: 'Redeem Rewards',
      description: 'Exchange your earned coins for educational resources, premium courses, and exclusive developer tools.',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      id: 6,
      icon: 'Calendar',
      title: 'Event Management',
      description: 'Participate in coding events, hackathons, and workshops. Create and manage your own developer meetups.',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Choose ProjX?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover the powerful features that make ProjX the ultimate platform for 
            open-source contributors to monetize their skills and grow their careers.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features?.map((feature) => (
            <div
              key={feature?.id}
              className="bg-card rounded-lg p-6 shadow-card hover:shadow-modal transition-spring hover-scale group"
            >
              <div className={`w-12 h-12 ${feature?.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                <Icon 
                  name={feature?.icon} 
                  size={24} 
                  className={feature?.color}
                />
              </div>
              
              <h3 className="text-xl font-semibold text-card-foreground mb-3">
                {feature?.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature?.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Ready to start earning from your open-source contributions?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-spring hover-scale inline-flex items-center space-x-2">
              <Icon name="Github" size={20} />
              <span>Get Started Now</span>
            </button>
            <button className="border border-border text-foreground px-8 py-3 rounded-lg font-semibold hover:bg-muted transition-spring hover-scale inline-flex items-center space-x-2">
              <Icon name="Play" size={20} />
              <span>Watch Demo</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureShowcase;