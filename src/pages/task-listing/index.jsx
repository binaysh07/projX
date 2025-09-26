import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import NavigationBar from '../../components/ui/NavigationBar';
import FilterToolbar from './components/FilterToolbar';
import TaskGrid from './components/TaskGrid';
import Pagination from './components/Pagination';
import QuickApplyModal from './components/QuickApplyModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TaskListing = () => {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTask, setSelectedTask] = useState(null);
  const [isQuickApplyOpen, setIsQuickApplyOpen] = useState(false);
  const itemsPerPage = 9;

  const [filters, setFilters] = useState({
    search: '',
    difficulty: '',
    technology: '',
    sort: 'newest',
    rewardRange: {
      min: 0,
      max: 10000
    }
  });

  // Mock task data
  const mockTasks = [
    {
      id: 1,
      title: "React Dashboard Component Development",
      description: `Create a comprehensive dashboard component with real-time data visualization, responsive design, and interactive charts. The component should support multiple themes and be fully accessible with WCAG compliance.`,
      difficulty: "Intermediate",
      reward: 2500,
      estimatedTime: "15-20 hours",
      applicants: 12,
      skills: ["React", "TypeScript", "Tailwind CSS", "Chart.js"],
      maintainer: {
        name: "Sarah Chen",
        organization: "TechFlow Inc",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg"
      },
      postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
    },
    {
      id: 2,
      title: "Python API Integration Module",
      description: `Develop a robust API integration module for handling third-party service connections with proper error handling, rate limiting, and comprehensive logging functionality.`,
      difficulty: "Advanced",
      reward: 3800,
      estimatedTime: "25-30 hours",
      applicants: 8,
      skills: ["Python", "FastAPI", "PostgreSQL", "Redis"],
      maintainer: {
        name: "Michael Rodriguez",
        organization: "DataSync Solutions",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg"
      },
      postedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000)
    },
    {
      id: 3,
      title: "Vue.js E-commerce Cart Component",
      description: `Build a feature-rich shopping cart component with item management, quantity updates, discount calculations, and seamless checkout integration.`,
      difficulty: "Beginner",
      reward: 1200,
      estimatedTime: "8-12 hours",
      applicants: 24,
      skills: ["Vue.js", "JavaScript", "CSS3", "Vuex"],
      maintainer: {
        name: "Emma Thompson",
        organization: "ShopEasy",
        avatar: "https://randomuser.me/api/portraits/women/28.jpg"
      },
      postedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000)
    },
    {
      id: 4,
      title: "Node.js Authentication Middleware",
      description: `Create secure authentication middleware with JWT token handling, role-based access control, and comprehensive security features including rate limiting and brute force protection.`,
      difficulty: "Advanced",
      reward: 4200,
      estimatedTime: "30-35 hours",
      applicants: 6,
      skills: ["Node.js", "Express", "JWT", "MongoDB"],
      maintainer: {
        name: "David Kim",
        organization: "SecureAuth",
        avatar: "https://randomuser.me/api/portraits/men/35.jpg"
      },
      postedDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000)
    },
    {
      id: 5,
      title: "Angular Form Validation Library",
      description: `Develop a comprehensive form validation library with custom validators, async validation support, and seamless integration with Angular reactive forms.`,
      difficulty: "Intermediate",
      reward: 2800,
      estimatedTime: "18-22 hours",
      applicants: 15,
      skills: ["Angular", "TypeScript", "RxJS", "Jasmine"],
      maintainer: {
        name: "Lisa Wang",
        organization: "FormMaster",
        avatar: "https://randomuser.me/api/portraits/women/42.jpg"
      },
      postedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000)
    },
    {
      id: 6,
      title: "Go Microservice Template",
      description: `Create a production-ready microservice template with Docker containerization, health checks, metrics collection, and comprehensive documentation.`,
      difficulty: "Advanced",
      reward: 5000,
      estimatedTime: "40-45 hours",
      applicants: 4,
      skills: ["Go", "Docker", "Kubernetes", "Prometheus"],
      maintainer: {
        name: "Alex Johnson",
        organization: "CloudNative Co",
        avatar: "https://randomuser.me/api/portraits/men/29.jpg"
      },
      postedDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 35 * 24 * 60 * 60 * 1000)
    },
    {
      id: 7,
      title: "React Native Mobile App UI",
      description: `Design and implement a modern mobile app interface with smooth animations, gesture handling, and cross-platform compatibility for iOS and Android.`,
      difficulty: "Intermediate",
      reward: 3200,
      estimatedTime: "22-28 hours",
      applicants: 18,
      skills: ["React Native", "JavaScript", "Expo", "Styled Components"],
      maintainer: {
        name: "Maria Garcia",
        organization: "MobileFirst",
        avatar: "https://randomuser.me/api/portraits/women/36.jpg"
      },
      postedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000)
    },
    {
      id: 8,
      title: "Rust CLI Tool Development",
      description: `Build a command-line tool for file processing with parallel execution, progress tracking, and comprehensive error handling using Rust's performance capabilities.`,
      difficulty: "Advanced",
      reward: 3600,
      estimatedTime: "28-32 hours",
      applicants: 7,
      skills: ["Rust", "CLI", "Tokio", "Clap"],
      maintainer: {
        name: "James Wilson",
        organization: "RustTools",
        avatar: "https://randomuser.me/api/portraits/men/41.jpg"
      },
      postedDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    },
    {
      id: 9,
      title: "JavaScript Testing Framework Plugin",
      description: `Create a Jest plugin for enhanced testing capabilities with custom matchers, snapshot testing improvements, and detailed reporting features.`,
      difficulty: "Beginner",
      reward: 1500,
      estimatedTime: "10-15 hours",
      applicants: 32,
      skills: ["JavaScript", "Jest", "Node.js", "Testing"],
      maintainer: {
        name: "Sophie Brown",
        organization: "TestPro",
        avatar: "https://randomuser.me/api/portraits/women/25.jpg"
      },
      postedDate: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000)
    },
    {
      id: 10,
      title: "TypeScript Utility Library",
      description: `Develop a comprehensive utility library with type-safe functions, comprehensive documentation, and extensive test coverage for common development tasks.`,
      difficulty: "Intermediate",
      reward: 2200,
      estimatedTime: "16-20 hours",
      applicants: 21,
      skills: ["TypeScript", "JavaScript", "Jest", "Rollup"],
      maintainer: {
        name: "Robert Davis",
        organization: "UtilityHub",
        avatar: "https://randomuser.me/api/portraits/men/38.jpg"
      },
      postedDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000)
    }
  ];

  // Load tasks on component mount
  useEffect(() => {
    const loadTasks = async () => {
      setLoading(true);
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTasks(mockTasks);
      setLoading(false);
    };

    loadTasks();
  }, []);

  // Filter and sort tasks
  useEffect(() => {
    let filtered = [...tasks];

    // Search filter
    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      filtered = filtered?.filter(task =>
        task?.title?.toLowerCase()?.includes(searchTerm) ||
        task?.description?.toLowerCase()?.includes(searchTerm) ||
        task?.skills?.some(skill => skill?.toLowerCase()?.includes(searchTerm))
      );
    }

    // Difficulty filter
    if (filters?.difficulty) {
      filtered = filtered?.filter(task =>
        task?.difficulty?.toLowerCase() === filters?.difficulty?.toLowerCase()
      );
    }

    // Technology filter
    if (filters?.technology) {
      filtered = filtered?.filter(task =>
        task?.skills?.some(skill =>
          skill?.toLowerCase()?.includes(filters?.technology?.toLowerCase())
        )
      );
    }

    // Reward range filter
    filtered = filtered?.filter(task =>
      task?.reward >= filters?.rewardRange?.min &&
      task?.reward <= filters?.rewardRange?.max
    );

    // Sort tasks
    switch (filters?.sort) {
      case 'newest':
        filtered?.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));
        break;
      case 'reward-high':
        filtered?.sort((a, b) => b?.reward - a?.reward);
        break;
      case 'reward-low':
        filtered?.sort((a, b) => a?.reward - b?.reward);
        break;
      case 'difficulty-easy':
        const difficultyOrder = { 'beginner': 1, 'intermediate': 2, 'advanced': 3 };
        filtered?.sort((a, b) => difficultyOrder?.[a?.difficulty?.toLowerCase()] - difficultyOrder?.[b?.difficulty?.toLowerCase()]);
        break;
      case 'difficulty-hard':
        const reverseDifficultyOrder = { 'beginner': 3, 'intermediate': 2, 'advanced': 1 };
        filtered?.sort((a, b) => reverseDifficultyOrder?.[a?.difficulty?.toLowerCase()] - reverseDifficultyOrder?.[b?.difficulty?.toLowerCase()]);
        break;
      case 'deadline':
        filtered?.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
        break;
      default:
        break;
    }

    setFilteredTasks(filtered);
    setCurrentPage(1);
  }, [tasks, filters]);

  // Pagination
  const totalPages = Math.ceil(filteredTasks?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTasks = filteredTasks?.slice(startIndex, startIndex + itemsPerPage);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      difficulty: '',
      technology: '',
      sort: 'newest',
      rewardRange: {
        min: 0,
        max: 10000
      }
    });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickApply = (taskId) => {
    const task = tasks?.find(t => t?.id === taskId);
    setSelectedTask(task);
    setIsQuickApplyOpen(true);
  };

  const handleApplicationSubmit = async (taskId, applicationData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Application submitted:', {
      taskId,
      applicationData,
      timestamp: new Date()?.toISOString()
    });

    // Show success notification (in real app, use toast notification)
    alert('Application submitted successfully! The maintainer will review your application soon.');
  };

  return (
    <>
      <Helmet>
        <title>Task Listing - ProjX Platform</title>
        <meta name="description" content="Discover and apply for coding opportunities. Browse tasks by difficulty, technology, and reward potential on ProjX platform." />
        <meta name="keywords" content="coding tasks, freelance development, open source, programming jobs, React, JavaScript, Python" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <NavigationBar userRole="contributor" isAuthenticated={true} />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  Available Tasks
                </h1>
                <p className="text-muted-foreground">
                  Discover coding opportunities that match your skills and interests
                </p>
              </div>
              <div className="hidden md:flex items-center space-x-4">
                <Button
                  variant="outline"
                  iconName="Filter"
                  iconPosition="left"
                  onClick={() => window.scrollTo({ top: 200, behavior: 'smooth' })}
                >
                  Filters
                </Button>
                <Button
                  variant="outline"
                  iconName="RefreshCw"
                  iconPosition="left"
                  onClick={() => window.location?.reload()}
                >
                  Refresh
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="ListTodo" size={20} className="text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total Tasks</p>
                    <p className="text-lg font-semibold text-foreground">
                      {tasks?.length}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="Coins" size={20} className="text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Reward</p>
                    <p className="text-lg font-semibold text-foreground">
                      {Math.round(tasks?.reduce((sum, task) => sum + task?.reward, 0) / tasks?.length)?.toLocaleString()} PXC
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={20} className="text-secondary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Active Contributors</p>
                    <p className="text-lg font-semibold text-foreground">
                      {tasks?.reduce((sum, task) => sum + task?.applicants, 0)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <Icon name="TrendingUp" size={20} className="text-success" />
                  <div>
                    <p className="text-sm text-muted-foreground">New Today</p>
                    <p className="text-lg font-semibold text-foreground">
                      {tasks?.filter(task => {
                        const today = new Date();
                        const taskDate = new Date(task.postedDate);
                        return taskDate?.toDateString() === today?.toDateString();
                      })?.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Toolbar */}
          <FilterToolbar
            filters={filters}
            onFiltersChange={handleFiltersChange}
            taskCount={filteredTasks?.length}
            onClearFilters={handleClearFilters}
          />

          {/* Task Grid */}
          <TaskGrid
            tasks={paginatedTasks}
            loading={loading}
            onQuickApply={handleQuickApply}
          />

          {/* Pagination */}
          {!loading && filteredTasks?.length > 0 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredTasks?.length}
              itemsPerPage={itemsPerPage}
              onPageChange={handlePageChange}
            />
          )}
        </main>

        {/* Quick Apply Modal */}
        <QuickApplyModal
          isOpen={isQuickApplyOpen}
          onClose={() => setIsQuickApplyOpen(false)}
          task={selectedTask}
          onSubmit={handleApplicationSubmit}
        />
      </div>
    </>
  );
};

export default TaskListing;