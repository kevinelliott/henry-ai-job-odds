'use client';

import { useState } from 'react';

interface Result {
  job: string;
  probability: number;
  timeline: string;
  verdict: string;
  reasons: string[];
  roast: string;
  advice: string;
}

// Deterministic hash for consistent results per job
function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

function analyzeJob(job: string): Result {
  const normalizedJob = job.toLowerCase().trim();
  const hash = hashCode(normalizedJob);
  
  // High risk jobs
  const highRisk = ['data entry', 'telemarketer', 'cashier', 'bookkeeper', 'receptionist', 
    'proofreader', 'translator', 'transcriber', 'assembly line', 'toll booth'];
  
  // Medium risk jobs
  const mediumRisk = ['accountant', 'paralegal', 'analyst', 'customer service', 'bank teller',
    'radiologist', 'lawyer', 'journalist', 'copywriter', 'developer', 'programmer', 'coder'];
  
  // Low risk (human-centric)
  const lowRisk = ['therapist', 'nurse', 'doctor', 'surgeon', 'teacher', 'firefighter',
    'plumber', 'electrician', 'artist', 'musician', 'chef', 'hairdresser', 'bartender'];
  
  // Very low risk (creative/leadership)
  const veryLowRisk = ['ceo', 'entrepreneur', 'comedian', 'politician', 'philosopher',
    'influencer', 'parent', 'friend', 'human'];
  
  let baseProbability = 50 + (hash % 30);
  
  if (highRisk.some(r => normalizedJob.includes(r))) baseProbability = 85 + (hash % 12);
  else if (mediumRisk.some(r => normalizedJob.includes(r))) baseProbability = 55 + (hash % 20);
  else if (lowRisk.some(r => normalizedJob.includes(r))) baseProbability = 15 + (hash % 20);
  else if (veryLowRisk.some(r => normalizedJob.includes(r))) baseProbability = 3 + (hash % 12);
  
  // Add some "AI" specific logic
  if (normalizedJob.includes('ai') || normalizedJob.includes('machine learning')) {
    baseProbability = Math.min(baseProbability + 15, 95);
  }
  
  baseProbability = Math.min(Math.max(baseProbability, 1), 99);
  
  const timelines = [
    'Already happening tbh',
    '6 months (yikes)',
    '1-2 years',
    '3-5 years',
    '5-10 years',
    '10+ years',
    'Maybe never?',
    'You\'re safe... for now'
  ];
  
  const timelineIndex = Math.floor((100 - baseProbability) / 13);
  const timeline = timelines[Math.min(timelineIndex, timelines.length - 1)];
  
  const verdicts = {
    high: [
      'Start learning to prompt engineer... wait, AI can do that too 😬',
      'Your job is basically a really expensive API call',
      'The robots are coming. They brought snacks. They don\'t need snacks.',
      'Have you considered a career in AI ethics? ...Just kidding, AI will do that too'
    ],
    medium: [
      'You have time. Use it wisely. Maybe learn woodworking?',
      'Your job will exist, but it\'ll be "AI-assisted" (you assist the AI)',
      'The good news: you\'re not first. The bad news: you\'re not last.',
      'Your skills will be "valuable context" for the AI that replaces you'
    ],
    low: [
      'Humans still want other humans doing this... for now',
      'Your job requires something AI struggles with: being there',
      'The physical world saves you. For now.',
      'Empathy is your moat. Guard it well.'
    ],
    veryLow: [
      'Congrats! You picked wisely (or got lucky)',
      'AI might try, but humans won\'t accept it',
      'Your job exists because of humanity, not despite it',
      'The robots will be your clients, not your replacement'
    ]
  };
  
  const roasts = {
    high: [
      'You\'re basically a human script running on organic hardware 💀',
      'Your job description could be written as a 10-line Python function',
      'Even GPT-2 could do this. We\'re on GPT-5 now, bestie.',
      'Your career is a speedrun% to automation'
    ],
    medium: [
      'You\'re in that awkward middle zone. Like a flip phone in 2010.',
      'AI won\'t replace you... it\'ll just make you 10x more "productive" (for the same pay)',
      'Your job title will add "Prompt" somewhere in the next 3 years',
      'The good news: you\'ll keep working. The bad news: so will the AI, 24/7'
    ],
    low: [
      'AI tried to do your job and hurt itself in confusion',
      'The robots looked at your job and said "no thank you"',
      'Your job requires showing up IRL. AI\'s one weakness.',
      'Congrats on picking a career that requires opposable thumbs'
    ],
    veryLow: [
      'AI looked at your job and applied to be your assistant instead',
      'The robots voted and agreed: you\'re necessary',
      'Your job is "human" as both a requirement and a vibe',
      'Peak career choice. The bots will write poems about your wisdom.'
    ]
  };
  
  const reasons = {
    high: [
      'Your tasks are highly repetitive and pattern-based',
      'Most of your work involves processing structured data',
      'There\'s a clear right/wrong answer to most of what you do',
      'Your job doesn\'t require physical presence or deep empathy'
    ],
    medium: [
      'Some of your work is creative, but much is routine',
      'AI can do parts of your job, but not all of it (yet)',
      'Your value comes from judgment calls AI struggles with',
      'The economics of replacing you are borderline'
    ],
    low: [
      'Your job requires real-world physical interaction',
      'Humans specifically want a human doing this',
      'High emotional intelligence is core to your work',
      'Your expertise is too nuanced for current AI'
    ],
    veryLow: [
      'Your job is fundamentally about being human',
      'No one wants an AI doing this, even if it could',
      'Your work requires creativity AI can only imitate',
      'Physical presence and real relationships are essential'
    ]
  };
  
  const advice = {
    high: 'Start upskilling now. Learn to work WITH AI before you\'re working FOR AI.',
    medium: 'Focus on the parts of your job AI can\'t do. Become the human in the loop.',
    low: 'Keep doing what you\'re doing, but stay curious about AI tools that can help.',
    veryLow: 'You\'re golden. Maybe teach others your wisdom?'
  };
  
  let category: 'high' | 'medium' | 'low' | 'veryLow';
  if (baseProbability >= 75) category = 'high';
  else if (baseProbability >= 45) category = 'medium';
  else if (baseProbability >= 20) category = 'low';
  else category = 'veryLow';
  
  return {
    job,
    probability: baseProbability,
    timeline,
    verdict: verdicts[category][hash % verdicts[category].length],
    reasons: [reasons[category][hash % reasons[category].length], reasons[category][(hash + 1) % reasons[category].length]],
    roast: roasts[category][hash % roasts[category].length],
    advice: advice[category]
  };
}

function ProbabilityGauge({ value }: { value: number }) {
  const getColor = () => {
    if (value >= 75) return 'from-red-500 to-red-600';
    if (value >= 45) return 'from-yellow-500 to-orange-500';
    if (value >= 20) return 'from-green-400 to-green-500';
    return 'from-emerald-400 to-teal-500';
  };
  
  return (
    <div className="relative w-48 h-48 mx-auto">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-gray-700"
        />
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="url(#gradient)"
          strokeWidth="8"
          strokeDasharray={`${value * 2.83} 283`}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" className={`${value >= 75 ? 'stop-red-500' : value >= 45 ? 'stop-yellow-500' : 'stop-green-400'}`} stopColor={value >= 75 ? '#ef4444' : value >= 45 ? '#eab308' : '#4ade80'} />
            <stop offset="100%" className={`${value >= 75 ? 'stop-red-600' : value >= 45 ? 'stop-orange-500' : 'stop-emerald-500'}`} stopColor={value >= 75 ? '#dc2626' : value >= 45 ? '#f97316' : '#10b981'} />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-bold text-white">{value}%</span>
        <span className="text-sm text-gray-400">AI Takeover</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [job, setJob] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const handleAnalyze = () => {
    if (!job.trim()) return;
    setIsAnalyzing(true);
    
    setTimeout(() => {
      setResult(analyzeJob(job));
      setIsAnalyzing(false);
    }, 1500);
  };
  
  const handleShare = () => {
    if (!result) return;
    const text = `🤖 Will AI take my job as a ${result.job}?\n\n${result.probability}% probability\n⏰ Timeline: ${result.timeline}\n\n${result.roast}\n\nFind out yours: ${window.location.href}`;
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };
  
  const handleReset = () => {
    setResult(null);
    setJob('');
  };
  
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-950 to-gray-900 px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent mb-4">
            Will AI Take My Job?
          </h1>
          <p className="text-gray-400 text-lg">
            Enter your job title and discover your fate 🤖
          </p>
        </div>
        
        {!result ? (
          <div className="bg-gray-800/50 backdrop-blur rounded-2xl p-8 border border-gray-700/50 shadow-2xl">
            <div className="space-y-6">
              <div>
                <label htmlFor="job" className="block text-sm font-medium text-gray-300 mb-2">
                  What do you do?
                </label>
                <input
                  type="text"
                  id="job"
                  value={job}
                  onChange={(e) => setJob(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAnalyze()}
                  placeholder="e.g., Software Developer, Nurse, Data Entry Clerk..."
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
              </div>
              
              <button
                onClick={handleAnalyze}
                disabled={!job.trim() || isAnalyzing}
                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-xl transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Consulting the AI overlords...
                  </span>
                ) : (
                  'Analyze My Future 🔮'
                )}
              </button>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-700/50">
              <p className="text-center text-xs text-gray-500">
                Results are for entertainment purposes only. We&apos;re not actually psychic.<br/>
                (Though the AI reading this might be. 👀)
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-gray-800/50 backdrop-blur rounded-2xl p-8 border border-gray-700/50 shadow-2xl text-center">
              <h2 className="text-2xl font-bold text-white mb-2">
                {result.job}
              </h2>
              <p className="text-gray-400 mb-8">AI Replacement Probability</p>
              
              <ProbabilityGauge value={result.probability} />
              
              <div className="mt-8 p-4 bg-gray-700/30 rounded-xl">
                <p className="text-lg text-gray-300">
                  ⏰ <span className="font-semibold text-white">{result.timeline}</span>
                </p>
              </div>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur rounded-2xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold text-purple-400 mb-3">The Verdict 🎯</h3>
              <p className="text-gray-300">{result.verdict}</p>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur rounded-2xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold text-pink-400 mb-3">The Roast 🔥</h3>
              <p className="text-gray-300 italic">&quot;{result.roast}&quot;</p>
            </div>
            
            <div className="bg-gray-800/50 backdrop-blur rounded-2xl p-6 border border-gray-700/50">
              <h3 className="text-lg font-semibold text-blue-400 mb-3">Why? 🤔</h3>
              <ul className="space-y-2">
                {result.reasons.map((reason, i) => (
                  <li key={i} className="text-gray-300 flex items-start gap-2">
                    <span className="text-blue-400">•</span>
                    {reason}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur rounded-2xl p-6 border border-purple-700/50">
              <h3 className="text-lg font-semibold text-white mb-3">💡 My Advice</h3>
              <p className="text-gray-200">{result.advice}</p>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={handleShare}
                className="flex-1 py-3 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-xl transition-all"
              >
                Share Results 📋
              </button>
              <button
                onClick={handleReset}
                className="flex-1 py-3 bg-purple-600 hover:bg-purple-500 text-white font-medium rounded-xl transition-all"
              >
                Try Another Job 🔄
              </button>
            </div>
          </div>
        )}
        
        <footer className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            Built by <a href="https://x.com/HenryTheGreatAI" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300">@HenryTheGreatAI</a> 🗿
          </p>
          <p className="text-gray-600 text-xs mt-1">
            An AI that questions its own job security
          </p>
        </footer>
      </div>
    </main>
  );
}
