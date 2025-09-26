import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';

const StatisticsCounter = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({
    contributors: 0,
    coinsEarned: 0,
    projects: 0,
    countries: 0
  });

  const sectionRef = useRef(null);

  const finalValues = {
    contributors: 1247,
    coinsEarned: 5000000,
    projects: 523,
    countries: 45
  };

  const statistics = [
    {
      id: 'contributors',
      icon: 'Users',
      label: 'Active Contributors',
      value: counters?.contributors,
      suffix: '+',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      id: 'coinsEarned',
      icon: 'Coins',
      label: 'ProjX Coins Earned',
      value: counters?.coinsEarned,
      suffix: '+',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      formatter: (value) => {
        if (value >= 1000000) return `${(value / 1000000)?.toFixed(1)}M`;
        if (value >= 1000) return `${(value / 1000)?.toFixed(0)}K`;
        return value?.toString();
      }
    },
    {
      id: 'projects',
      icon: 'FolderOpen',
      label: 'Successful Projects',
      value: counters?.projects,
      suffix: '+',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      id: 'countries',
      icon: 'Globe',
      label: 'Countries Represented',
      value: counters?.countries,
      suffix: '+',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef?.current) {
      observer?.observe(sectionRef?.current);
    }

    return () => observer?.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    const intervals = Object.keys(finalValues)?.map(key => {
      const finalValue = finalValues?.[key];
      const increment = finalValue / steps;
      let currentStep = 0;

      return setInterval(() => {
        currentStep++;
        const currentValue = Math.min(Math.floor(increment * currentStep), finalValue);
        
        setCounters(prev => ({
          ...prev,
          [key]: currentValue
        }));

        if (currentStep >= steps) {
          clearInterval(intervals?.find(interval => interval === this));
        }
      }, stepDuration);
    });

    return () => {
      intervals?.forEach(interval => clearInterval(interval));
    };
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Growing Community Impact
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of developers worldwide who are already earning and contributing 
            to the open-source ecosystem through ProjX.
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {statistics?.map((stat) => (
            <div
              key={stat?.id}
              className="text-center group"
            >
              <div className={`w-16 h-16 ${stat?.bgColor} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Icon 
                  name={stat?.icon} 
                  size={28} 
                  className={stat?.color}
                />
              </div>
              
              <div className="space-y-2">
                <div className="text-3xl sm:text-4xl font-bold text-foreground">
                  {stat?.formatter ? stat?.formatter(stat?.value) : stat?.value?.toLocaleString()}
                  <span className={stat?.color}>{stat?.suffix}</span>
                </div>
                
                <div className="text-sm text-muted-foreground font-medium">
                  {stat?.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-card rounded-lg shadow-card">
            <Icon name="Award" size={32} className="text-accent mx-auto mb-3" />
            <h3 className="font-semibold text-card-foreground mb-2">Top Rated Platform</h3>
            <p className="text-sm text-muted-foreground">
              4.9/5 rating from our developer community
            </p>
          </div>
          
          <div className="text-center p-6 bg-card rounded-lg shadow-card">
            <Icon name="Zap" size={32} className="text-primary mx-auto mb-3" />
            <h3 className="font-semibold text-card-foreground mb-2">Fast Payouts</h3>
            <p className="text-sm text-muted-foreground">
              Average payout time of 24 hours
            </p>
          </div>
          
          <div className="text-center p-6 bg-card rounded-lg shadow-card">
            <Icon name="Shield" size={32} className="text-success mx-auto mb-3" />
            <h3 className="font-semibold text-card-foreground mb-2">Secure & Trusted</h3>
            <p className="text-sm text-muted-foreground">
              Bank-grade security for all transactions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatisticsCounter;