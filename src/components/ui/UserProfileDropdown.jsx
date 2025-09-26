import React, { useState, useRef, useEffect } from 'react';

import Icon from '../AppIcon';
import Image from '../AppImage';

const UserProfileDropdown = ({ userRole = 'contributor', isMobile = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const userProfile = {
    name: 'Alex Johnson',
    email: 'alex.johnson@example.com',
    avatar: '/assets/images/avatar-placeholder.jpg',
    role: userRole === 'admin' ? 'Administrator' : 'Contributor'
  };

  const menuItems = [
    {
      label: 'Profile Settings',
      icon: 'User',
      action: () => console.log('Navigate to profile settings')
    },
    {
      label: 'Account Settings',
      icon: 'Settings',
      action: () => console.log('Navigate to account settings')
    },
    {
      label: 'Help & Support',
      icon: 'HelpCircle',
      action: () => console.log('Navigate to help')
    },
    {
      label: 'Sign Out',
      icon: 'LogOut',
      action: () => console.log('Handle logout'),
      destructive: true
    }
  ];

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const closeDropdown = () => {
    setIsOpen(false);
  };

  const handleItemClick = (action) => {
    action();
    closeDropdown();
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        closeDropdown();
      }
    };

    const handleEscape = (event) => {
      if (event?.key === 'Escape') {
        closeDropdown();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  if (isMobile) {
    return (
      <div className="space-y-3">
        <div className="flex items-center space-x-3 px-4 py-3 bg-muted rounded-lg">
          <Image
            src={userProfile?.avatar}
            alt={userProfile?.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {userProfile?.name}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {userProfile?.email}
            </p>
            <p className="text-xs text-accent font-medium">
              {userProfile?.role}
            </p>
          </div>
        </div>
        <div className="space-y-2">
          {menuItems?.map((item, index) => (
            <button
              key={index}
              onClick={() => handleItemClick(item?.action)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-spring hover-scale focus-ring ${
                item?.destructive
                  ? 'text-destructive hover:bg-destructive/10' :'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon name={item?.icon} size={18} />
              <span className="text-sm font-medium">{item?.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={toggleDropdown}
        className="flex items-center space-x-2 p-2 rounded-lg transition-spring hover-scale hover:bg-muted focus-ring"
        aria-label="User menu"
        aria-expanded={isOpen}
      >
        <Image
          src={userProfile?.avatar}
          alt={userProfile?.name}
          className="w-8 h-8 rounded-full object-cover"
        />
        <div className="hidden lg:block text-left">
          <p className="text-sm font-medium text-foreground">
            {userProfile?.name}
          </p>
          <p className="text-xs text-muted-foreground">
            {userProfile?.role}
          </p>
        </div>
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`text-muted-foreground transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-popover border border-border rounded-lg shadow-modal z-[1010]">
          <div className="p-4 border-b border-border">
            <div className="flex items-center space-x-3">
              <Image
                src={userProfile?.avatar}
                alt={userProfile?.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-popover-foreground truncate">
                  {userProfile?.name}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {userProfile?.email}
                </p>
                <p className="text-xs text-accent font-medium">
                  {userProfile?.role}
                </p>
              </div>
            </div>
          </div>
          
          <div className="py-2">
            {menuItems?.map((item, index) => (
              <button
                key={index}
                onClick={() => handleItemClick(item?.action)}
                className={`w-full flex items-center space-x-3 px-4 py-2 text-left transition-spring hover-scale focus-ring ${
                  item?.destructive
                    ? 'text-destructive hover:bg-destructive/10' :'text-popover-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span className="text-sm">{item?.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserProfileDropdown;