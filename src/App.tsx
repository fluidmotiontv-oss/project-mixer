/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Music, Shield, Presentation, Cpu, Check, ArrowRight, Clock, MonitorPlay, Bot, Tv, CircleDollarSign } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  updated: string;
  created: string;
  icon: React.ReactNode;
}

const projects: Project[] = [
  {
    id: 'pitch-deck',
    title: '$100M Pitch Deck Studio',
    description: 'Interactive pitch deck presenter, live financial unit economics modeler, and AI VC partner rehearsal coach to win $100M+ venture backing.',
    updated: '5 days ago',
    created: 'Aug 13, 2026',
    icon: <Presentation className="w-5 h-5" />,
  },
  {
    id: 'aegis',
    title: 'Aegis: Digital Bodyguard Generator',
    description: 'Generate a customized system prompt for a personal AI digital bodyguard.',
    updated: '3 days ago',
    created: '3 days ago',
    icon: <Shield className="w-5 h-5" />,
  },
  {
    id: 'aether',
    title: 'Aether.OS',
    description: 'A futuristic spatial web operating system featuring neural AI intelligence, interactive quantum shell, ethereal soundscapes, synaptic notes, and dynamic workspaces.',
    updated: 'Aug 20, 2026',
    created: 'Aug 14, 2026',
    icon: <Music className="w-5 h-5" />,
  },
  {
    id: 'ai-architect',
    title: 'AI System Architect & Software Studio',
    description: 'Interactive AI system architect and software development environment.',
    updated: 'Just now',
    created: 'Just now',
    icon: <Cpu className="w-5 h-5" />,
  },
  {
    id: 'storefront',
    title: 'The best time you will forever spend',
    description: 'High-converting storefront with interactive D9 Clock, Lotus Piano, 432 Hz frequency healer & tuner, turnkey Stripe checkout, and interactive copywriting engine.',
    updated: '1 hour ago',
    created: '7 hours ago',
    icon: <Clock className="w-5 h-5" />,
  },
  {
    id: 'dragon-9-sync',
    title: 'Dragon 9: Synchronise Time',
    description: 'Pitch presentation for an animated stand-up special.',
    updated: '4 hours ago',
    created: '6 days ago',
    icon: <MonitorPlay className="w-5 h-5" />,
  },
  {
    id: 'dragon-9-eco',
    title: 'Dragon9 Ecosystem',
    description: 'Autonomous multi-agent generator, enterprise sales copilot, and digital asset optimizer powered by aegis-agent-generator.ai.studio.',
    updated: '6 hours ago',
    created: '20 hours ago',
    icon: <Bot className="w-5 h-5" />,
  },
  {
    id: 'fluid-motion-tv',
    title: 'Fluid Motion TV - Horizon Broadcast',
    description: 'Interactive 4K broadcast experience featuring the WebGL Horizon Plasma Engine, Dragon Nine 54-minute clock, Tide Oracle telemetry, and cinematic scroll mode.',
    updated: '8 hours ago',
    created: 'Aug 4, 2026',
    icon: <Tv className="w-5 h-5" />,
  },
  {
    id: 'revenue-engine-ai',
    title: 'RevenueEngine-AI',
    description: 'AI-driven revenue optimization and autonomous monetization engine.',
    updated: 'Just now',
    created: 'Just now',
    icon: <CircleDollarSign className="w-5 h-5" />,
  }
];

export default function App() {
  const [selectedProjects, setSelectedProjects] = useState<Set<string>>(new Set());
  const [isMixing, setIsMixing] = useState(false);
  const [mixResult, setMixResult] = useState<string | null>(null);

  const toggleProject = (id: string) => {
    const newSelected = new Set(selectedProjects);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedProjects(newSelected);
  };

  const handleMix = () => {
    if (selectedProjects.size < 2) return;
    
    setIsMixing(true);
    setMixResult(null);
    
    // Simulate mixing process
    setTimeout(() => {
      setIsMixing(false);
      setMixResult("Aether OS Bodyguard Edition: A spatial web operating system with a built-in neural AI digital bodyguard that coaches you on $100M venture pitches while dynamically architecting your software systems.");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-light tracking-tight text-white mb-2 flex items-center gap-3">
              <Sparkles className="w-8 h-8 text-indigo-400" />
              Project Mixer
            </h1>
            <p className="text-neutral-400">Select multiple projects to blend their core concepts into something new.</p>
          </div>
          
          <button
            onClick={handleMix}
            disabled={selectedProjects.size < 2 || isMixing}
            className={`px-6 py-3 rounded-full flex items-center gap-2 font-medium transition-all ${
              selectedProjects.size >= 2 
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]' 
                : 'bg-neutral-800 text-neutral-500 cursor-not-allowed'
            }`}
          >
            {isMixing ? (
              <span className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 animate-spin" />
                Mixing Concepts...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Mix Selected ({selectedProjects.size})
                <ArrowRight className="w-4 h-4" />
              </span>
            )}
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project) => (
            <div 
              key={project.id}
              onClick={() => toggleProject(project.id)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer relative overflow-hidden ${
                selectedProjects.has(project.id)
                  ? 'border-indigo-500 bg-indigo-500/10'
                  : 'border-neutral-800 bg-neutral-900/50 hover:border-neutral-700 hover:bg-neutral-800/50'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${
                  selectedProjects.has(project.id) ? 'bg-indigo-500/20 text-indigo-300' : 'bg-neutral-800 text-neutral-400'
                }`}>
                  {project.icon}
                </div>
                
                <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${
                  selectedProjects.has(project.id) ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-neutral-700'
                }`}>
                  {selectedProjects.has(project.id) && <Check className="w-4 h-4" />}
                </div>
              </div>
              
              <h3 className="text-lg font-medium text-white mb-2">{project.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6 line-clamp-3">
                {project.description}
              </p>
              
              <div className="flex items-center justify-between text-xs text-neutral-500 pt-4 border-t border-neutral-800/50">
                <span>Updated {project.updated}</span>
                <span>Created {project.created}</span>
              </div>
            </div>
          ))}
        </div>
        
        {mixResult && (
          <div className="mt-12 p-8 rounded-2xl border border-indigo-500/30 bg-indigo-950/20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h3 className="text-sm font-medium text-indigo-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Generated Concept
            </h3>
            <p className="text-xl leading-relaxed text-indigo-50">
              {mixResult}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
