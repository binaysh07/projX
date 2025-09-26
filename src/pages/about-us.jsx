import React from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../components/AppIcon';
import NavigationBar from '../components/ui/NavigationBar';

const AboutUs = () => {
  return (
    <>
      <Helmet>
        <title>About Us | ProjX</title>
        <meta name="description" content="Learn more about the ProjX team, our story, and our commitment to empowering developers and open-source innovation." />
      </Helmet>
      <NavigationBar userRole="guest" isAuthenticated={true} />
      <section className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-20">
        <div className="max-w-3xl w-full text-center">
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
              <Icon name="Users" size={40} className="text-primary" />
            </span>
          </div>
          <h1 className="text-4xl font-extrabold text-foreground mb-4 tracking-tight">About ProjX</h1>
          <p className="text-lg text-muted-foreground mb-8">
            <span className="text-primary font-semibold">ProjX</span> is a next-generation open-source platform where <span className="text-accent font-semibold">Developers</span> and <span className="text-success font-semibold">Contributors</span> collaborate, innovate, and build the future of technology together. We connect companies, teams, and individuals to solve real-world problems and reward talent.
          </p>
          <div className="grid gap-8 md:grid-cols-3 mt-8">
            <div className="bg-card rounded-xl shadow-card p-6 flex flex-col items-center">
              <Icon name="UserCog" size={32} className="text-accent mb-2" />
              <h2 className="text-xl font-semibold mb-2">Developers</h2>
              <p className="text-muted-foreground">
                Developers (including companies) can post tasks, test contributors' skills, and drive innovation. They shape the roadmap and ensure quality.
              </p>
            </div>
            <div className="bg-card rounded-xl shadow-card p-6 flex flex-col items-center">
              <Icon name="UserCheck" size={32} className="text-success mb-2" />
              <h2 className="text-xl font-semibold mb-2">Contributors</h2>
              <p className="text-muted-foreground">
                Contributors help complete tasks, enhance features, and grow their reputation. They earn rewards, badges, and real-world recognition for their impact.
              </p>
            </div>
            <div className="bg-card rounded-xl shadow-card p-6 flex flex-col items-center">
              <Icon name="Users" size={32} className="text-primary mb-2" />
              <h2 className="text-xl font-semibold mb-2">Contributors & Developers</h2>
              <p className="text-muted-foreground">
                Some users are both: they can post tasks and contribute, unlocking the full power of ProjX. Their dual role is recognized with a special tag and access to all features.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-2 text-primary">Why ProjX?</h3>
            <p className="text-muted-foreground mb-6">
              We believe in transparency, inclusivity, and rewarding excellence. Our platform is built by developers, for developers—empowering you to make a difference and get recognized for your skills.
            </p>
            <a
              href="mailto:hello@projx.dev"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-accent text-accent-foreground font-semibold shadow transition hover:bg-accent/80 focus-ring"
            >
              <Icon name="Mail" size={20} className="mr-2" />
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutUs;
