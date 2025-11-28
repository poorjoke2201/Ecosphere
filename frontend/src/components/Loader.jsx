import React from 'react';
import { Leaf } from 'lucide-react';

const Loader = ({ size = 'medium', text = 'Loading...', fullScreen = false }) => {
  const sizeClasses = {
    small: 'h-4 w-4',
    medium: 'h-8 w-8',
    large: 'h-12 w-12'
  };

  const containerClasses = fullScreen 
    ? 'fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50'
    : 'flex items-center justify-center';

  return (
    <div className={containerClasses}>
      <div className="text-center">
        <div className="relative inline-block">
          <Leaf 
            className={`${sizeClasses[size]} text-primary-500 animate-spin`} 
            style={{ animationDuration: '2s' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`${sizeClasses[size]} border-2 border-primary-200 rounded-full animate-pulse`}></div>
          </div>
        </div>
        {text && (
          <p className="mt-3 text-sm text-gray-600 animate-pulse">
            {text}
          </p>
        )}
      </div>
    </div>
  );
};

// Loading skeleton component
export const Skeleton = ({ type = 'text', count = 1, className = '' }) => {
  const skeletonBase = 'bg-gray-200 animate-pulse rounded';
  
  const skeletonTypes = {
    text: 'h-4 w-full',
    heading: 'h-6 w-3/4',
    card: 'h-32 w-full',
    avatar: 'h-12 w-12 rounded-full',
    button: 'h-10 w-32',
    image: 'h-48 w-full'
  };

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div 
          key={index}
          className={`${skeletonBase} ${skeletonTypes[type]} ${className}`}
          style={{ animationDelay: `${index * 0.1}s` }}
        />
      ))}
    </>
  );
};

// Loading overlay component
export const LoadingOverlay = ({ isLoading, children, text = 'Processing...' }) => {
  if (!isLoading) return children;
  
  return (
    <div className="relative">
      {children}
      <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
        <Loader size="medium" text={text} />
      </div>
    </div>
  );
}

export default Loader;