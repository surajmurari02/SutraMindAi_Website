"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button, Input } from '@/shared/ui';
import { authService } from '@/services/auth.service';
import toast from 'react-hot-toast';

interface LoginFormProps {
  onSuccess?: () => void;
  onRegisterClick?: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSuccess,
  onRegisterClick,
}) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authService.login(formData);
      
      if (response.success) {
        toast.success('Login successful!');
        onSuccess?.();
      } else {
        toast.error(response.message || 'Login failed');
      }
    } catch (error) {
      toast.error('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof typeof formData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto"
    >
      <div className="bg-white dark:bg-blacksection p-8 rounded-lg shadow-solid-8 dark:shadow-none">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-2">
            Welcome Back
          </h2>
          <p className="text-waterloo">
            Sign in to your account to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            type="email"
            label="Email Address"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange('email')}
            required
          />

          <Input
            type="password"
            label="Password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange('password')}
            required
          />

          <div className="flex items-center justify-between">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="rounded border-stroke text-primary focus:ring-primary"
              />
              <span className="ml-2 text-sm text-waterloo">Remember me</span>
            </label>
            
            <button
              type="button"
              className="text-sm text-primary hover:text-primaryho"
            >
              Forgot password?
            </button>
          </div>

          <Button
            type="submit"
            fullWidth
            loading={loading}
            size="lg"
          >
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-waterloo">
            Don't have an account?{' '}
            <button
              onClick={onRegisterClick}
              className="text-primary hover:text-primaryho font-medium"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default LoginForm;