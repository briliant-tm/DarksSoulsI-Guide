'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useParams } from 'next/navigation';

const guideData: Record<string, {
  title: string;
  description: string;
  difficulty: string;
  type: string;
  content: string;
}> = {
  '1': {
    title: 'Getting Started',
    description: 'Begin your journey through Lordran with essential tips',
    difficulty: 'Beginner',
    type: 'Walkthrough',
    content: `
# Getting Started in Dark Souls I

Welcome to Lordran! This guide will help you take your first steps into the world of Dark Souls.

## Essential Tips for Beginners

### 1. Learn to Roll
Rolling is your primary means of dodging attacks. Practice rolling in a safe area before facing enemies.

### 2. Bonfires are Your Friends
Bonfires serve as checkpoints. Always rest at them to recover HP and save your progress.

### 3. Upgrade Your Estus Flask
The Estus Flask is crucial for healing. Upgrade it whenever possible to increase your healing capacity.

### 4. Parry and Riposte
Learn to time your parries correctly. A successful parry leads to a riposte that deals massive damage.

## First Steps
1. Start at the Northern Undead Asylum
2. Defeat the Asylum Demon
3. Make your way to Firelink Shrine
4. Join the Warriors of Sunlight covenant

Remember, death is part of the learning process. Use each death to learn enemy patterns and improve your skills.
    `
  },
  '2': {
    title: 'Boss Battle Guide',
    description: 'Master strategies for defeating all bosses',
    difficulty: 'Intermediate',
    type: 'Boss Guide',
    content: `
# Boss Battle Strategies

Master the art of boss combat with these proven strategies.

## General Boss Fighting Tips

### Preparation
- Upgrade your weapon +5 minimum
- Have at least 2-3 Estus Flasks
- Learn the boss's attack patterns
- Practice positioning and dodging

### Combat Tactics
- Stay aggressive but cautious
- Use the environment to your advantage
- Learn to punish boss attacks
- Manage your stamina carefully

## Specific Boss Strategies

### Capra Demon
- Dodge the rolling attack
- Attack when it recovers from swings
- Use firebombs if available

### Taurus Demon
- Strafe around it while attacking
- Watch for the charge attack
- Target the tail for critical hits

### Ornstein and Smough
- Focus on one at a time
- Use the pillars for cover
- Watch for Smough's grab attack

Remember: Patience and practice are key to victory.
    `
  },
  '3': {
    title: 'Optimized Builds',
    description: 'Create powerful character builds for any playstyle',
    difficulty: 'Advanced',
    type: 'Build Guide',
    content: `
# Character Build Guide

Create the perfect build for your playstyle.

## Build Types

### Strength Build
**Focus:** Heavy weapons, high damage output
- Primary: Strength
- Secondary: Vitality, Endurance
- Weapons: Greatswords, Ultra Greatswords
- Playstyle: Aggressive, high risk/high reward

### Dexterity Build
**Focus:** Fast weapons, mobility
- Primary: Dexterity
- Secondary: Endurance, Vitality
- Weapons: Katanas, Curved Swords, Bows
- Playstyle: Hit-and-run, precise strikes

### Magic Build
**Focus:** Sorceries and pyromancies
- Primary: Intelligence
- Secondary: Faith (for some spells)
- Weapons: Staffs, Talismans
- Playstyle: Ranged combat, crowd control

### Quality Build
**Focus:** Balanced stats, versatility
- Primary: Strength + Dexterity (balanced)
- Secondary: Vitality, Endurance
- Weapons: Most weapon types
- Playstyle: Adaptive, well-rounded

## Stat Progression
1. Early Game (Levels 1-30): Focus on survivability
2. Mid Game (Levels 30-60): Develop your main stats
3. Late Game (Levels 60+): Fine-tune for endgame

Choose a build that matches your preferred combat style and stick with it!
    `
  }
};

export default function GuidePage(): JSX.Element {
  const params = useParams();
  const guideId = params.id as string;
  const guide = guideData[guideId];

  if (!guide) {
    return (
      <main className="min-h-screen w-full bg-dark-bg pt-20">
        <div className="container-px mx-auto max-w-4xl">
          <div className="text-center py-20">
            <h1 className="text-4xl font-gothic font-bold text-ash-light mb-4">
              Guide Not Found
            </h1>
            <p className="text-lg text-ash mb-8">
              The guide you're looking for doesn't exist.
            </p>
            <Link
              href="/guides"
              className="inline-block px-6 py-3 bg-ember text-dark-bg font-bold rounded-lg hover:bg-ember-light transition-colors"
            >
              Back to Guides
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full bg-dark-bg pt-20">
      <div className="container-px mx-auto max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/guides"
            className="inline-block text-gold hover:text-gold-light mb-4 text-sm font-bold"
          >
            ← Back to Guides
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-ember/10 text-ember text-sm font-bold rounded-full">
              {guide.type}
            </span>
            <span className="px-3 py-1 bg-gold/10 text-gold text-sm font-bold rounded-full">
              {guide.difficulty}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-gothic font-bold text-ash-light mb-4">
            {guide.title}
          </h1>
          <p className="text-lg text-ash">
            {guide.description}
          </p>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="glass-morphism rounded-lg p-8"
        >
          <div
            className="prose prose-invert prose-gold max-w-none"
            dangerouslySetInnerHTML={{
              __html: guide.content
                .split('\n')
                .map(line => {
                  // Convert markdown headers
                  if (line.startsWith('# ')) {
                    return `<h1 class="text-3xl font-gothic font-bold text-ash-light mb-4 mt-8">${line.substring(2)}</h1>`;
                  }
                  if (line.startsWith('## ')) {
                    return `<h2 class="text-2xl font-gothic font-bold text-ash-light mb-3 mt-6">${line.substring(3)}</h2>`;
                  }
                  if (line.startsWith('### ')) {
                    return `<h3 class="text-xl font-bold text-gold mb-2 mt-4">${line.substring(4)}</h3>`;
                  }
                  // Convert numbered lists
                  if (/^\d+\./.test(line)) {
                    return `<li class="text-ash mb-2 ml-6">${line}</li>`;
                  }
                  // Convert bullet points
                  if (line.startsWith('- ')) {
                    return `<li class="text-ash mb-2 ml-6">${line.substring(2)}</li>`;
                  }
                  // Empty lines
                  if (line.trim() === '') {
                    return '<br/>';
                  }
                  // Regular paragraphs
                  return `<p class="text-ash mb-4 leading-relaxed">${line}</p>`;
                })
                .join('')
            }}
          />
        </motion.div>
      </div>
    </main>
  );
}