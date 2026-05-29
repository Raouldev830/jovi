'use client';

import Navigation from '@/components/Navigation';
import { BookOpen, Zap, Shield, Award, ArrowRight, Lock, MapPin, AlertTriangle } from 'lucide-react';
import { useState } from 'react';

const lessonModules = [
  {
    id: '1',
    title: 'Personal Safety Basics',
    ageGroup: '6-9',
    description: 'Learn how to stay safe in everyday situations',
    lessons: 4,
    completed: 3,
    icon: Shield,
  },
  {
    id: '2',
    title: 'Stranger Awareness',
    ageGroup: '6-9',
    description: 'Understand how to identify and avoid suspicious people',
    lessons: 5,
    completed: 2,
    icon: AlertTriangle,
  },
  {
    id: '3',
    title: 'Safe Routes & Navigation',
    ageGroup: '10-12',
    description: 'Master the skills to travel safely in your community',
    lessons: 6,
    completed: 4,
    icon: MapPin,
  },
  {
    id: '4',
    title: 'Digital Safety',
    ageGroup: '10-12',
    description: 'Stay safe online and protect your information',
    lessons: 5,
    completed: 3,
    icon: Lock,
  },
  {
    id: '5',
    title: 'Self-Defense Basics',
    ageGroup: '13-14',
    description: 'Build confidence with basic self-defense techniques',
    lessons: 7,
    completed: 0,
    icon: Zap,
  },
];

interface SelectedLesson {
  id: string;
  title: string;
}

export default function Education() {
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<'all' | '6-9' | '10-12' | '13-14'>('all');
  const [selectedLesson, setSelectedLesson] = useState<SelectedLesson | null>(null);

  const filteredModules =
    selectedAgeGroup === 'all'
      ? lessonModules
      : lessonModules.filter((m) => m.ageGroup === selectedAgeGroup);

  const mockLesson = selectedLesson
    ? lessonModules.find((l) => l.id === selectedLesson.id)
    : null;

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-primary" />
              Child Safety Education
            </h1>
            <p className="text-muted-foreground mt-2">
              Gamified lessons teaching children how to stay safe and healthy
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 mb-8">
            {['all', '6-9', '10-12', '13-14'].map((age) => (
              <button
                key={age}
                onClick={() => setSelectedAgeGroup(age as any)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  selectedAgeGroup === age
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-border'
                }`}
              >
                {age === 'all' ? 'All Ages' : `Ages ${age}`}
              </button>
            ))}
          </div>

          {/* Lessons Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredModules.map((module) => {
              const Icon = module.icon;
              const progress = (module.completed / module.lessons) * 100;

              return (
                <div
                  key={module.id}
                  onClick={() => setSelectedLesson({ id: module.id, title: module.title })}
                  className="bg-card rounded-lg border border-border shadow-sm p-6 hover:shadow-md transition-all cursor-pointer hover:border-primary"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                      {module.ageGroup}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-2">{module.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{module.description}</p>

                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-foreground">
                        {module.completed} of {module.lessons}
                      </span>
                      <span className="text-xs text-muted-foreground">{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary rounded-full h-2 transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>

                  <button className="w-full px-4 py-2 rounded-lg bg-primary/10 text-primary font-semibold hover:bg-primary/20 transition-colors flex items-center justify-center gap-2">
                    {module.completed === module.lessons ? (
                      <>
                        <Award className="w-4 h-4" />
                        Completed
                      </>
                    ) : (
                      <>
                        Continue
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Lesson Detail Modal */}
          {selectedLesson && mockLesson && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
              <div className="bg-card rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-foreground">{mockLesson.title}</h2>
                  <button
                    onClick={() => setSelectedLesson(null)}
                    className="text-muted-foreground hover:text-foreground text-2xl"
                  >
                    ×
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  {/* Lesson Content */}
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-3">Lesson 1: Introduction</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Welcome to {mockLesson.title}! In this module, you&apos;ll learn important skills to keep
                      yourself and your friends safe. Each lesson includes interactive games and quizzes to help
                      you practice what you&apos;ve learned.
                    </p>
                  </div>

                  {/* Key Takeaways */}
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-3">Key Points</h3>
                    <ul className="space-y-2">
                      {[
                        'Always trust your instincts',
                        'Know how to reach trusted adults',
                        'Learn your phone number and address',
                        'Practice safe routes regularly',
                      ].map((point, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                          <span className="text-primary font-bold">✓</span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive Elements */}
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                    <h4 className="font-semibold text-foreground mb-3">Interactive Quiz</h4>
                    <div className="space-y-3">
                      <p className="text-sm text-foreground font-semibold">
                        What should you do if you feel unsafe?
                      </p>
                      {['Go to a trusted adult', 'Hide and be quiet', 'Run away', 'Call for help'].map((option, i) => (
                        <button
                          key={i}
                          className="w-full text-left px-3 py-2 rounded border border-border hover:bg-primary/10 hover:border-primary transition-all text-sm text-foreground"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-border">
                    <button className="flex-1 px-4 py-2 rounded-lg bg-muted text-foreground font-semibold hover:bg-border transition-colors">
                      Previous Lesson
                    </button>
                    <button className="flex-1 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-colors">
                      Next Lesson
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Achievement Section */}
          <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-6">
            <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-secondary" />
              Your Achievements
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: '5 Lessons', emoji: '🎓' },
                { name: 'Perfect Quiz', emoji: '⭐' },
                { name: 'Safety Hero', emoji: '🦸' },
                { name: 'Community Helper', emoji: '🤝' },
              ].map((achievement, i) => (
                <div key={i} className="text-center p-3 rounded-lg bg-card border border-border">
                  <div className="text-3xl mb-1">{achievement.emoji}</div>
                  <p className="text-xs font-semibold text-foreground">{achievement.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
