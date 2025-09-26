import React, { useState } from 'react';

import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const QuickApplyModal = ({ isOpen, onClose, task, onSubmit }) => {
  const [formData, setFormData] = useState({
    coverLetter: '',
    estimatedHours: '',
    portfolioLink: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsSubmitting(true);
    
    try {
      await onSubmit(task?.id, formData);
      onClose();
      setFormData({
        coverLetter: '',
        estimatedHours: '',
        portfolioLink: ''
      });
    } catch (error) {
      console.error('Application submission failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !task) return null;

  return (
    <div className="fixed inset-0 z-[1050] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-lg shadow-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              Quick Apply
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Apply for: {task?.title}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            iconName="X"
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Task Summary */}
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-foreground">
                Reward: {task?.reward?.toLocaleString()} PXC
              </span>
              <span className="text-sm text-muted-foreground">
                {task?.difficulty} level
              </span>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {task?.description}
            </p>
          </div>

          {/* Cover Letter */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Cover Letter *
            </label>
            <textarea
              value={formData?.coverLetter}
              onChange={(e) => handleInputChange('coverLetter', e?.target?.value)}
              placeholder="Tell the maintainer why you're the right person for this task..."
              rows={4}
              required
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">
              Minimum 50 characters required
            </p>
          </div>

          {/* Estimated Hours */}
          <Input
            label="Estimated Hours *"
            type="number"
            placeholder="How many hours will this take?"
            value={formData?.estimatedHours}
            onChange={(e) => handleInputChange('estimatedHours', e?.target?.value)}
            min="1"
            max="168"
            required
            description="Be realistic with your time estimate"
          />

          {/* Portfolio Link */}
          <Input
            label="Portfolio/GitHub Link"
            type="url"
            placeholder="https://github.com/yourusername or portfolio link"
            value={formData?.portfolioLink}
            onChange={(e) => handleInputChange('portfolioLink', e?.target?.value)}
            description="Optional: Share relevant work examples"
          />

          {/* Skills Match */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Required Skills
            </label>
            <div className="flex flex-wrap gap-2">
              {task?.skills?.map((skill, index) => (
                <span
                  key={skill}
                  className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary"
                >
                  {skill}
                </span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Make sure you have experience with these technologies
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              loading={isSubmitting}
              iconName="Send"
              iconPosition="left"
              disabled={formData?.coverLetter?.length < 50 || !formData?.estimatedHours}
            >
              Submit Application
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuickApplyModal;