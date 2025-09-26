import React from 'react';
import { Helmet } from 'react-helmet';
import Icon from '../components/AppIcon';
import NavigationBar from '../components/ui/NavigationBar';

const Vision = () => {
  return (
    <>
      <Helmet>
        <title>Our Vision | ProjX</title>
        <meta name="description" content="Discover the vision and mission behind ProjX: empowering developers, fostering open-source innovation, and building a sustainable future for tech talent." />
      </Helmet>
      <NavigationBar userRole="guest" isAuthenticated={true} />
      <section className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-20">
        <div className="max-w-3xl w-full text-center">
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10">
              <Icon name="Eye" size={40} className="text-primary" />
            </span>
          </div>
          <h1 className="text-4xl font-extrabold text-foreground mb-4 tracking-tight">Our Vision</h1>
          <p className="text-lg text-muted-foreground mb-8">
            <span className="text-primary font-semibold">ProjX</span> envisions a world where every developer and contributor can collaborate, innovate, and be rewarded for their impact. We are building a global ecosystem where talent meets opportunity, and open-source becomes a sustainable career path.
          </p>
          <div className="grid gap-8 md:grid-cols-3 mt-8">
            <div className="bg-card rounded-xl shadow-card p-6 flex flex-col items-center">
              <Icon name="UserCog" size={32} className="text-accent mb-2" />
              <h2 className="text-xl font-semibold mb-2">For Developers</h2>
              <p className="text-muted-foreground">
                Post tasks, test contributors, and drive innovation. Developers (including companies) are the architects of progress, shaping the future and ensuring quality.
              </p>
            </div>
            <div className="bg-card rounded-xl shadow-card p-6 flex flex-col items-center">
              <Icon name="UserCheck" size={32} className="text-success mb-2" />
              <h2 className="text-xl font-semibold mb-2">For Contributors</h2>
              <p className="text-muted-foreground">
                Collaborate, solve challenges, and enhance projects. Contributors grow their skills, earn rewards, and gain recognition in a thriving community.
              </p>
            </div>
            <div className="bg-card rounded-xl shadow-card p-6 flex flex-col items-center">
              <Icon name="Users" size={32} className="text-primary mb-2" />
              <h2 className="text-xl font-semibold mb-2">For Both</h2>
              <p className="text-muted-foreground">
                Some are both: they post and contribute, unlocking all features and a special tag. ProjX celebrates hybrid talent and leadership.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-2 text-primary">Shape the Future with Us</h3>
            <p className="text-muted-foreground mb-6">
              Whether you are a developer, contributor, or both, your journey starts here. Join us to build, learn, and lead in the open-source revolution.
            </p>
            <a
              href="https://github.com/your-org/projx"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-accent text-accent-foreground font-semibold shadow transition hover:bg-accent/80 focus-ring"
            >
              <Icon name="HeartHandshake" size={20} className="mr-2" />
              Contribute to ProjX
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Vision;
