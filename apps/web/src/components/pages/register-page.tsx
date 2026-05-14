'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

export default function RegisterPage(): JSX.Element {
  const router = useRouter();
  const { register, isLoading, error, clearError } = useAuth();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setLocalError(null);
    clearError();

    if (!username || !email || !password || !confirmPassword) {
      setLocalError('Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }

    if (username.length < 3) {
      setLocalError('Username must be at least 3 characters');
      return;
    }

    try {
      await register(username, email, password);
      router.push('/dashboard');
    } catch (err: any) {
      setLocalError(err.message || 'Registration failed');
    }
  };

  const displayError = localError || error;

  return (
    <main className="min-h-screen w-full bg-dark-bg flex items-center justify-center pt-20 pb-20">
      <div className="w-full max-w-md px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-morphism p-8 rounded-lg"
        >
          <h1 className="text-3xl font-gothic font-bold text-ash-light mb-2 text-center">
            Create Account
          </h1>
          <p className="text-ash text-center mb-8">Join Dark Souls Guide community</p>

          {displayError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-500/10 border border-red-500/50 text-red-400 rounded-lg text-sm"
            >
              {displayError}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-ash-light text-sm font-medium mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Choose your username"
                className="w-full px-4 py-2 bg-dark-800 border border-dark-600 text-ash-light rounded-lg focus:outline-none focus:border-ember transition-colors"
                disabled={isLoading}
                required
              />
              <p className="text-ash text-xs mt-1">Min 3 characters</p>
            </div>

            <div>
              <label className="block text-ash-light text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2 bg-dark-800 border border-dark-600 text-ash-light rounded-lg focus:outline-none focus:border-ember transition-colors"
                disabled={isLoading}
                required
              />
            </div>

            <div>
              <label className="block text-ash-light text-sm font-medium mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full px-4 py-2 bg-dark-800 border border-dark-600 text-ash-light rounded-lg focus:outline-none focus:border-ember transition-colors"
                disabled={isLoading}
                required
              />
              <p className="text-ash text-xs mt-1">Min 6 characters</p>
            </div>

            <div>
              <label className="block text-ash-light text-sm font-medium mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full px-4 py-2 bg-dark-800 border border-dark-600 text-ash-light rounded-lg focus:outline-none focus:border-ember transition-colors"
                disabled={isLoading}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 bg-gradient-to-r from-ember to-ember-light text-dark-bg font-bold rounded-lg hover:shadow-ember-glow transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-dark-600">
            <p className="text-ash text-sm text-center">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-gold hover:text-gold-light font-medium">
                Sign in
              </Link>
            </p>
            <p className="text-ash text-sm text-center mt-2">
              <Link href="/" className="text-gold hover:text-gold-light">
                Continue as guest
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
