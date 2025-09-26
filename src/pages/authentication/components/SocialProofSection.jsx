import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialProofSection = () => {
  const stats = [
    {
      icon: 'Users',
      value: '12,847',
      label: 'Active Contributors',
      growth: '+23% this month'
    },
    {
      icon: 'DollarSign',
      value: '$2.4M',
      label: 'Total Earnings',
      growth: '+45% this quarter'
    },
    {
      icon: 'GitBranch',
      value: '8,392',
      label: 'Projects Funded',
      growth: '+18% this week'
    }
  ];

  const recentJoins = [
    {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      role: 'React Developer',
      timeAgo: '2 hours ago'
    },
    {
      name: 'Alex Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      role: 'Python Engineer',
      timeAgo: '4 hours ago'
    },
    {
      name: 'Maya Patel',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      role: 'Full Stack Developer',
      timeAgo: '6 hours ago'
    }
  ];

  const testimonials = [
    {
      text: `ProjX transformed my open-source contributions into a sustainable income stream. I've earned over $5,000 in just 3 months!`,author: 'David Kim',role: 'Senior Developer',avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      rating: 5
    },
    {
      text: `The platform makes it easy to find meaningful projects and get paid for quality contributions. Highly recommended!`,
      author: 'Lisa Zhang',role: 'Frontend Specialist',avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
      rating: 5
    }
  ];

  return (
    <div className="space-y-8">
      {/* Platform Stats */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-card">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="TrendingUp" size={20} className="text-primary mr-2" />
          Platform Growth
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {stats?.map((stat, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={stat?.icon} size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-lg font-bold text-foreground">{stat?.value}</p>
                  <p className="text-sm text-muted-foreground">{stat?.label}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-success font-medium">{stat?.growth}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Recent Joins */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-card">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="UserPlus" size={20} className="text-secondary mr-2" />
          Recent Contributors
        </h3>
        <div className="space-y-3">
          {recentJoins?.map((user, index) => (
            <div key={index} className="flex items-center space-x-3 p-2 hover:bg-muted/50 rounded-lg transition-colors">
              <Image
                src={user?.avatar}
                alt={user?.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{user?.name}</p>
                <p className="text-xs text-muted-foreground">{user?.role}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">{user?.timeAgo}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-sm text-center text-muted-foreground">
            <span className="text-primary font-medium">247 developers</span> joined this week
          </p>
        </div>
      </div>
      {/* Testimonials */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-card">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="MessageSquare" size={20} className="text-accent mr-2" />
          Success Stories
        </h3>
        <div className="space-y-4">
          {testimonials?.map((testimonial, index) => (
            <div key={index} className="p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-1 mb-2">
                {[...Array(testimonial?.rating)]?.map((_, i) => (
                  <Icon key={i} name="Star" size={14} className="text-accent fill-current" />
                ))}
              </div>
              <p className="text-sm text-foreground mb-3 italic">
                "{testimonial?.text}"
              </p>
              <div className="flex items-center space-x-2">
                <Image
                  src={testimonial?.avatar}
                  alt={testimonial?.author}
                  className="w-6 h-6 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs font-medium text-foreground">{testimonial?.author}</p>
                  <p className="text-xs text-muted-foreground">{testimonial?.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Trust Indicators */}
      <div className="bg-card rounded-xl p-6 border border-border shadow-card">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Shield" size={20} className="text-success mr-2" />
          Trusted Platform
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center space-x-2">
            <Icon name="Lock" size={16} className="text-success" />
            <span className="text-sm text-muted-foreground">Bank-level Security</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="CheckCircle" size={16} className="text-success" />
            <span className="text-sm text-muted-foreground">Verified Payments</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={16} className="text-success" />
            <span className="text-sm text-muted-foreground">10K+ Contributors</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Award" size={16} className="text-success" />
            <span className="text-sm text-muted-foreground">ISO Certified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialProofSection;