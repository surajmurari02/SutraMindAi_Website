"use client";

import React from 'react';
import { cn } from '@/shared/utils/cn';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: 'default' | 'filled' | 'outlined';
  inputSize?: 'sm' | 'md' | 'lg';
}

const inputVariants = {
  default: 'border border-stroke focus:border-primary dark:border-strokedark dark:focus:border-primary',
  filled: 'bg-stroke border-0 focus:bg-white focus:border focus:border-primary dark:bg-strokedark dark:focus:bg-black',
  outlined: 'border-2 border-stroke focus:border-primary dark:border-strokedark dark:focus:border-primary',
};

const inputSizes = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-2.5 text-base',
  lg: 'px-4 py-3 text-lg',
};

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helper,
  leftIcon,
  rightIcon,
  variant = 'default',
  inputSize = 'md',
  className,
  ...props
}) => {
  const inputId = React.useId();

  const baseClasses = cn(
    'w-full rounded-md transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-primary/20',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'dark:bg-black dark:text-white',
    inputVariants[variant],
    inputSizes[inputSize],
    leftIcon && 'pl-10',
    rightIcon && 'pr-10',
    error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
    className
  );

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-2 block text-sm font-medium text-black dark:text-white"
        >
          {label}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-waterloo">
            {leftIcon}
          </div>
        )}
        
        <input
          id={inputId}
          className={baseClasses}
          {...props}
        />
        
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-waterloo">
            {rightIcon}
          </div>
        )}
      </div>
      
      {(error || helper) && (
        <p className={cn(
          'mt-1 text-sm',
          error ? 'text-red-500' : 'text-waterloo'
        )}>
          {error || helper}
        </p>
      )}
    </div>
  );
};

export default Input;