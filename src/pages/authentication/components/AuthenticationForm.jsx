import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const AuthenticationForm = ({ mode, onModeChange }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    displayName: '',
    skills: '',
    agreeToTerms: false,
    role: 'contributor', // default role
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false
  });

  const mockCredentials = {
    email: 'demo@projx.com',
    password: 'Demo123!@#'
  };

  const skillSuggestions = [
    'React', 'JavaScript', 'TypeScript', 'Node.js', 'Python', 'Java', 'Go', 'Rust',
    'Docker', 'Kubernetes', 'AWS', 'MongoDB', 'PostgreSQL', 'GraphQL', 'REST API'
  ];

  const validatePassword = (password) => {
    const strength = {
      length: password?.length >= 8,
      uppercase: /[A-Z]/?.test(password),
      lowercase: /[a-z]/?.test(password),
      number: /\d/?.test(password),
      special: /[!@#$%^&*(),.?":{}|<>]/?.test(password)
    };
    setPasswordStrength(strength);
    return strength;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    if (name === 'password') {
      validatePassword(value);
    }

    // Clear errors when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else if (formData?.password?.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (mode === 'register') {
      if (!formData?.displayName) {
        newErrors.displayName = 'Display name is required';
      }

      if (!formData?.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData?.password !== formData?.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }

      if (!formData?.role) {
        newErrors.role = 'Please select a role';
      }

      if (!formData?.agreeToTerms) {
        newErrors.agreeToTerms = 'You must agree to the terms and conditions';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (mode === 'login') {
        // Check mock credentials
        if (formData?.email === mockCredentials?.email && formData?.password === mockCredentials?.password) {
          navigate('/contributor-dashboard');
        } else {
          setErrors({
            general: `Invalid credentials. Use ${mockCredentials?.email} / ${mockCredentials?.password}`
          });
        }
      } else {
        // Registration success
        navigate('/contributor-dashboard');
      }
    } catch (error) {
      setErrors({
        general: 'An error occurred. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGitHubAuth = async () => {
    setIsLoading(true);
    
    try {
      // Simulate GitHub OAuth
      await new Promise(resolve => setTimeout(resolve, 2000));
      navigate('/contributor-dashboard');
    } catch (error) {
      setErrors({
        general: 'GitHub authentication failed. Please try again.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getPasswordStrengthColor = () => {
    const validCount = Object.values(passwordStrength)?.filter(Boolean)?.length;
    if (validCount < 2) return 'bg-destructive';
    if (validCount < 4) return 'bg-warning';
    return 'bg-success';
  };

  const getPasswordStrengthText = () => {
    const validCount = Object.values(passwordStrength)?.filter(Boolean)?.length;
    if (validCount < 2) return 'Weak';
    if (validCount < 4) return 'Medium';
    return 'Strong';
  };

  return (
  <div className="w-full max-w-md mx-auto overflow-visible md:overflow-visible">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {mode === 'login' ? 'Welcome Back' : 'Join ProjX'}
        </h1>
        <p className="text-muted-foreground">
          {mode === 'login' ?'Sign in to continue your open-source journey' :'Start monetizing your coding skills today'
          }
        </p>
      </div>
      {errors?.general && (
        <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="AlertCircle" size={16} className="text-destructive" />
            <p className="text-sm text-destructive">{errors?.general}</p>
          </div>
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* GitHub OAuth Button */}
        <Button
          type="button"
          variant="outline"
          fullWidth
          onClick={handleGitHubAuth}
          disabled={isLoading}
          iconName="Github"
          iconPosition="left"
          className="border-2 hover:bg-muted"
        >
          Continue with GitHub
        </Button>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-background text-muted-foreground">or</span>
          </div>
        </div>

        {/* Email Input */}
        <Input
          label="Email Address"
          type="email"
          name="email"
          value={formData?.email}
          onChange={handleInputChange}
          placeholder="Enter your email"
          error={errors?.email}
          required
        />

        {/* Display Name (Register only) */}
        {mode === 'register' && (
          <Input
            label="Display Name"
            type="text"
            name="displayName"
            value={formData?.displayName}
            onChange={handleInputChange}
            placeholder="How should we call you?"
            error={errors?.displayName}
            required
          />
        )}

        {/* Password Input */}
        <div className="relative">
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData?.password}
            onChange={handleInputChange}
            placeholder="Enter your password"
            error={errors?.password}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-9 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Icon name={showPassword ? "EyeOff" : "Eye"} size={16} />
          </button>
        </div>

        {/* Password Strength (Register only) */}
        {mode === 'register' && formData?.password && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Password strength</span>
              <span className={`text-sm font-medium ${
                getPasswordStrengthColor()?.replace('bg-', 'text-')
              }`}>
                {getPasswordStrengthText()}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${getPasswordStrengthColor()}`}
                style={{ width: `${(Object.values(passwordStrength)?.filter(Boolean)?.length / 5) * 100}%` }}
              ></div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {Object.entries({
                'At least 8 characters': passwordStrength?.length,
                'Uppercase letter': passwordStrength?.uppercase,
                'Lowercase letter': passwordStrength?.lowercase,
                'Number': passwordStrength?.number,
                'Special character': passwordStrength?.special
              })?.map(([requirement, met]) => (
                <div key={requirement} className="flex items-center space-x-1">
                  <Icon 
                    name={met ? "Check" : "X"} 
                    size={12} 
                    className={met ? "text-success" : "text-muted-foreground"} 
                  />
                  <span className={met ? "text-success" : "text-muted-foreground"}>
                    {requirement}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Confirm Password (Register only) */}
        {mode === 'register' && (
          <Input
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={formData?.confirmPassword}
            onChange={handleInputChange}
            placeholder="Confirm your password"
            error={errors?.confirmPassword}
            required
          />
        )}

        {/* Role Selection (Register only) */}
        {mode === 'register' && (
          <div className="mb-2">
            <label className="block text-sm font-medium text-foreground mb-2">Select Your Role</label>
            <div className="flex flex-col gap-2 sm:flex-row sm:gap-4 flex-wrap">
              <label className={`flex-1 min-w-[160px] flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer transition-all ${formData.role === 'developer' ? 'border-primary bg-primary/10' : 'border-border bg-card'}`}>
                <input
                  type="radio"
                  name="role"
                  value="developer"
                  checked={formData.role === 'developer'}
                  onChange={handleInputChange}
                  className="accent-primary"
                />
                <Icon name="UserCog" size={18} className="text-primary" />
                Developer
              </label>
              <label className={`flex-1 min-w-[160px] flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer transition-all ${formData.role === 'contributor' ? 'border-success bg-success/10' : 'border-border bg-card'}`}>
                <input
                  type="radio"
                  name="role"
                  value="contributor"
                  checked={formData.role === 'contributor'}
                  onChange={handleInputChange}
                  className="accent-success"
                />
                <Icon name="UserCheck" size={18} className="text-success" />
                Contributor
              </label>
              <label className={`flex-1 min-w-[180px] flex items-center gap-2 px-4 py-2 rounded-lg border cursor-pointer transition-all ${formData.role === 'both' ? 'border-accent bg-accent/10' : 'border-border bg-card'}`}>
                <input
                  type="radio"
                  name="role"
                  value="both"
                  checked={formData.role === 'both'}
                  onChange={handleInputChange}
                  className="accent-accent"
                />
                <Icon name="Users" size={18} className="text-accent" />
                Contributor & Developer
              </label>
            </div>
            {errors?.role && <div className="text-destructive text-xs mt-1">{errors.role}</div>}
          </div>
        )}

        {/* Skills (Register only) */}
        {mode === 'register' && (
          <div>
            <Input
              label="Skills (Optional)"
              type="text"
              name="skills"
              value={formData?.skills}
              onChange={handleInputChange}
              placeholder="e.g., React, JavaScript, Python"
              description="Add your technical skills separated by commas"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {skillSuggestions?.slice(0, 8)?.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => {
                    const currentSkills = formData?.skills?.split(',')?.map(s => s?.trim())?.filter(Boolean);
                    if (!currentSkills?.includes(skill)) {
                      setFormData(prev => ({
                        ...prev,
                        skills: [...currentSkills, skill]?.join(', ')
                      }));
                    }
                  }}
                  className="px-2 py-1 text-xs bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground rounded-md transition-colors"
                >
                  + {skill}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Terms Agreement (Register only) */}
        {mode === 'register' && (
          <Checkbox
            label="I agree to the Terms of Service and Privacy Policy"
            name="agreeToTerms"
            checked={formData?.agreeToTerms}
            onChange={handleInputChange}
            error={errors?.agreeToTerms}
            required
          />
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          variant="default"
          fullWidth
          loading={isLoading}
          disabled={isLoading}
        >
          {mode === 'login' ? 'Sign In' : 'Create Account'}
        </Button>

        {/* Mode Toggle */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {mode === 'login' ? "Don't have an account?" : "Already have an account?"}
            {' '}
            <button
              type="button"
              onClick={() => onModeChange(mode === 'login' ? 'register' : 'login')}
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default AuthenticationForm;