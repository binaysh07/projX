import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'Full Stack Developer',
      location: 'Mumbai, India',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      earnings: '₹2,50,000',
      projects: 23,
      rating: 4.9,
      testimonial: `ProjX has completely transformed my freelancing career. I've earned over ₹2.5 lakhs in just 6 months while contributing to amazing open-source projects. The integrated IDE makes development seamless, and the community support is incredible.`,
      skills: ['React', 'Node.js', 'Python']
    },
    {
      id: 2,
      name: 'Rajesh Kumar',role: 'Backend Developer',location: 'Bangalore, India',avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',earnings: '₹1,80,000',projects: 18,rating: 5.0,testimonial: `The quality of projects on ProjX is outstanding. I've worked on enterprise-level applications and learned so much from the community. The coin system makes it fun and rewarding to contribute consistently.`,
      skills: ['Java', 'Spring Boot', 'MongoDB']
    },
    {
      id: 3,
      name: 'Anita Patel',
      role: 'Frontend Developer',
      location: 'Ahmedabad, India',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      earnings: '₹3,20,000',
      projects: 31,
      rating: 4.8,
      testimonial: `As a mother returning to tech after a break, ProjX gave me the flexibility to work on my schedule. The mentorship from senior developers and the structured task system helped me rebuild my confidence and skills.`,
      skills: ['Vue.js', 'CSS', 'TypeScript']
    },
    {
      id: 4,
      name: 'Arjun Singh',
      role: 'DevOps Engineer',
      location: 'Delhi, India',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      earnings: '₹4,10,000',
      projects: 27,
      rating: 5.0,
      testimonial: `ProjX's focus on open-source contributions aligns perfectly with my values. I've not only earned well but also built a strong GitHub profile that landed me my dream job. The platform's transparency is unmatched.`,
      skills: ['Docker', 'Kubernetes', 'AWS']
    }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials?.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
  };

  const currentTestimonial = testimonials?.[activeTestimonial];

  return (
    <section className="py-20 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Success Stories from Our Community
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from developers who have transformed their careers and earnings through ProjX
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl shadow-modal p-8 md:p-12 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
              <svg viewBox="0 0 128 128" fill="none" className="w-full h-full text-primary">
                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="2" />
                <circle cx="64" cy="64" r="40" stroke="currentColor" strokeWidth="1" />
                <circle cx="64" cy="64" r="20" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>

            <div className="relative z-10">
              {/* Quote Icon */}
              <div className="mb-6">
                <Icon name="Quote" size={32} className="text-primary opacity-60" />
              </div>

              {/* Testimonial Content */}
              <blockquote className="text-lg md:text-xl text-card-foreground leading-relaxed mb-8">
                "{currentTestimonial?.testimonial}"
              </blockquote>

              {/* Author Info */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex items-center space-x-4 mb-6 md:mb-0">
                  <Image
                    src={currentTestimonial?.avatar}
                    alt={currentTestimonial?.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-lg font-semibold text-card-foreground">
                      {currentTestimonial?.name}
                    </h4>
                    <p className="text-muted-foreground">
                      {currentTestimonial?.role}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {currentTestimonial?.location}
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">
                      {currentTestimonial?.earnings}
                    </div>
                    <div className="text-xs text-muted-foreground">Total Earned</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {currentTestimonial?.projects}
                    </div>
                    <div className="text-xs text-muted-foreground">Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center space-x-1">
                      <span className="text-2xl font-bold text-accent">
                        {currentTestimonial?.rating}
                      </span>
                      <Icon name="Star" size={16} className="text-accent fill-current" />
                    </div>
                    <div className="text-xs text-muted-foreground">Rating</div>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="mt-6 flex flex-wrap gap-2">
                {currentTestimonial?.skills?.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center mt-8 space-x-4">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center hover:bg-muted transition-spring hover-scale focus-ring"
              aria-label="Previous testimonial"
            >
              <Icon name="ChevronLeft" size={20} />
            </button>

            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonials?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-spring ${
                    index === activeTestimonial
                      ? 'bg-primary' :'bg-border hover:bg-muted-foreground'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center hover:bg-muted transition-spring hover-scale focus-ring"
              aria-label="Next testimonial"
            >
              <Icon name="ChevronRight" size={20} />
            </button>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Ready to write your own success story?
          </p>
          <button className="bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-spring hover-scale inline-flex items-center space-x-2">
            <Icon name="UserPlus" size={20} />
            <span>Join Our Community</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;