import React from 'react';

interface BadgeConfig {
  color: string;
  icon: React.ReactNode;
}

interface BadgeProps {
  label: string;
  config: BadgeConfig;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ label, config, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${config.color} ${className}`}>
      <span>{config.icon}</span>
      {label}
    </span>
  );
};

// Role Badge Component
interface RoleBadgeProps {
  role: string;
  className?: string;
}

export const RoleBadge: React.FC<RoleBadgeProps> = ({ role, className }) => {
  const getRoleColor = (role: string): string => {
    switch (role) {
      case 'SUPER_ADMIN':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'ADMIN':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'MASTER_DISTRIBUTOR':
        return 'bg-indigo-100 text-indigo-700 border-indigo-200';
      case 'DISTRIBUTOR':
        return 'bg-cyan-100 text-cyan-700 border-cyan-200';
      case 'RETAILER':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'USER':
        return 'bg-gray-100 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const colorClass = getRoleColor(role);
  const displayLabel = role.replace(/_/g, ' ');

  return (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${colorClass} ${className}`}>
      {displayLabel}
    </span>
  );
};

// Status Badge Component
interface StatusBadgeProps {
  status: string;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
  const getStatusConfig = (status: string): BadgeConfig => {
    const upperStatus = status.toUpperCase();
    
    switch (upperStatus) {
      case 'ACTIVE':
        return { 
          color: 'bg-green-100 text-green-700 border-green-200',
          icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
          )
        };
      case 'INACTIVE':
        return { 
          color: 'bg-gray-100 text-gray-700 border-gray-200',
          icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          )
        };
      case 'PENDING':
      case 'PENDING_VERIFICATION':
        return { 
          color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
          icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
          )
        };
      case 'SUSPENDED':
        return { 
          color: 'bg-red-100 text-red-700 border-red-200',
          icon: (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
            </svg>
          )
        };
      default:
        return { 
          color: 'bg-gray-100 text-gray-700 border-gray-200',
          icon: '❓'
        };
    }
  };

  const config = getStatusConfig(status);
  const displayLabel = status.toUpperCase();

  return <Badge label={displayLabel} config={config} className={className} />;
};

export default Badge;
