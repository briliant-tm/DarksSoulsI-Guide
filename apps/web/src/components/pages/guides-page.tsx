'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const guides = [
  {
    id: '1',
    title: 'Getting Started',
    description: 'Begin your journey through Lordran with essential tips',
    difficulty: 'Beginner',
    type: 'Walkthrough',
    estimatedTime: '15 min read'
  },
  {
    id: '2',
    title: 'Boss Battle Guide',
    description: 'Master strategies for defeating all bosses',
    difficulty: 'Intermediate',
    type: 'Boss Guide',
    estimatedTime: '25 min read'
  },
  {
    id: '3',
    title: 'Optimized Builds',
    description: 'Create powerful character builds for any playstyle',
    difficulty: 'Advanced',
    type: 'Build Guide',
    estimatedTime: '20 min read'
  }
];

export default function GuidesPage(): JSX.Element {
  return (
    <main className="min-h-screen w-full bg-dark-bg pt-20">
      <div className="container-px mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-gothic font-bold text-ash-light mb-4">
            Dark Souls I Guides
          </h1>
          <p className="text-lg text-ash max-w-2xl mx-auto">
            Comprehensive guides to help you master every aspect of Dark Souls I
          </p>
        </motion.div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {guides.map((guide, index) => (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-morphism rounded-lg overflow-hidden hover:shadow-gold-glow transition-all duration-300 group"
            >
              {/* Card header */}
              <div className="h-32 bg-gradient-to-br from-ember/20 to-gold/20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent" />
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="px-2 py-1 bg-dark-900/80 text-gold text-xs font-bold rounded">
                    {guide.estimatedTime}
                  </span>
                </div>
              </div>

              {/* Card content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 bg-ember/10 text-ember text-xs font-bold rounded-full">
                    {guide.type}
                  </span>
                  <span className="px-3 py-1 bg-gold/10 text-gold text-xs font-bold rounded-full">
                    {guide.difficulty}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-ash-light font-gothic mb-2">
                  {guide.title}
                </h3>
                <p className="text-ash text-sm mb-4">{guide.description}</p>
                <Link
                  href={`/guides/${guide.id}`}
                  className="inline-block text-gold hover:text-gold-light text-sm font-bold transition-colors"
                >
                  Read Guide →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coming Soon Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-center py-16"
        >
          <div className="glass-morphism rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-gothic font-bold text-ash-light mb-4">
              More Guides Coming Soon
            </h3>
            <p className="text-ash mb-6">
              We're working on additional guides including area walkthroughs, item locations,
              covenant guides, and advanced strategies.
            </p>
            <div className="flex flex-wrap justify-center gap-2 text-sm text-ash">
              <span className="px-3 py-1 bg-dark-800 rounded-full">Area Walkthroughs</span>
              <span className="px-3 py-1 bg-dark-800 rounded-full">Item Locations</span>
              <span className="px-3 py-1 bg-dark-800 rounded-full">Covenant Guide</span>
              <span className="px-3 py-1 bg-dark-800 rounded-full">Advanced Strategies</span>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
