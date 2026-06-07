import React from 'react';

const SkeletonLoader: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-100">
      <div className="flex flex-col items-center space-y-6">
        {/* Modern 3D Spinner */}
        <div className="relative w-20 h-20">
          {/* Outer ring */}
          <div className="absolute inset-0 border-4 border-primary/20 rounded-full"></div>
          {/* Spinning ring */}
          <div className="absolute inset-0 border-4 border-transparent border-t-primary border-r-primary rounded-full animate-spin"></div>
          {/* Inner pulsing dot */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-3 h-3 bg-primary rounded-full animate-ping"></div>
            <div className="absolute w-3 h-3 bg-primary rounded-full"></div>
          </div>
        </div>
        
        {/* Loading text with gradient */}
        <div className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary text-xl font-bold animate-pulse">
          Loading Your Experience...
        </div>
        
        {/* Progress bar */}
        <div className="w-64 h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary via-secondary to-primary animate-[shimmer_2s_ease-in-out_infinite] bg-[length:200%_100%]"></div>
        </div>
        
      </div>
      
      <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  );
};

export default SkeletonLoader;
