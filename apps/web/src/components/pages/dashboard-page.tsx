'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';

export default function DashboardPage(): JSX.Element {
  const router = useRouter();
  const { user, isLoading, logout } = useAuth();

  const handleLogout = async (): Promise<void> => {
    await logout();
    router.push('/');
  };

  if (isLoading) {
    return (
      <main className="min-h-screen w-full bg-dark-bg pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-ember"></div>
          <p className="text-ash mt-4">Loading...</p>
        </div>
      </main>
    );
  }

  if (!user) {
    router.push('/auth/login');
    return <></>;
  }

  return (
    <main className="min-h-screen w-full bg-dark-bg pt-20">
      <div className="container-px mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="py-8"
        >
          <h1 className="text-4xl md:text-5xl font-gothic font-bold text-ash-light mb-2">
            Dashboard
          </h1>
          <p className="text-lg text-ash mb-12">Welcome back, {user.username}!</p>

          {/* User Info Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="glass-morphism p-8 rounded-lg"
            >
              <h2 className="text-2xl font-gothic font-bold text-ash-light mb-6">
                Account Information
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-ash text-sm font-medium">Username</p>
                  <p className="text-ash-light font-semibold">{user.username}</p>
                </div>
                <div>
                  <p className="text-ash text-sm font-medium">Email</p>
                  <p className="text-ash-light font-semibold">{user.email}</p>
                </div>
                <div>
                  <p className="text-ash text-sm font-medium">Member Since</p>
                  <p className="text-ash-light font-semibold">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="glass-morphism p-8 rounded-lg"
            >
              <h2 className="text-2xl font-gothic font-bold text-ash-light mb-6">
                Quick Actions
              </h2>
              <div className="space-y-3">
                <Link
                  href="/guides"
                  className="block w-full px-4 py-3 bg-ember/10 hover:bg-ember/20 border border-ember text-ember font-semibold rounded-lg transition-colors text-center"
                >
                  Browse Guides
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500 text-red-400 font-semibold rounded-lg transition-colors"
                >
                  Logout
                </button>
              </div>
            </motion.div>
          </div>

          {/* Progress Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="glass-morphism p-8 rounded-lg"
          >
            <h2 className="text-2xl font-gothic font-bold text-ash-light mb-6">
              Your Progress
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-dark-800 rounded-lg">
                <div className="text-3xl font-bold text-gold mb-2">0</div>
                <p className="text-ash">Guides Read</p>
              </div>
              <div className="text-center p-6 bg-dark-800 rounded-lg">
                <div className="text-3xl font-bold text-gold mb-2">0</div>
                <p className="text-ash">Bosses Defeated</p>
              </div>
              <div className="text-center p-6 bg-dark-800 rounded-lg">
                <div className="text-3xl font-bold text-gold mb-2">0%</div>
                <p className="text-ash">Completion</p>
              </div>
            </div>
            <p className="text-ash text-sm mt-6 text-center">
              Progress tracking coming soon! Start reading guides to track your journey.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
