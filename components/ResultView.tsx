
import React from 'react';
import { AssessmentResult, Topic } from '../types';
import { RotateCcw, CheckCircle, Quote, Star } from 'lucide-react';

const ScoreCard: React.FC<{ label: string; score: number; feedback: string }> = ({ label, score, feedback }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-3">
    <div className="flex justify-between items-center">
      <span className="text-sm font-bold text-slate-400 uppercase tracking-wider">{label}</span>
      <span className="text-xl font-black text-indigo-600 bg-indigo-50 px-3 py-1 rounded-lg">{score.toFixed(1)}</span>
    </div>
    <p className="text-slate-600 text-sm leading-relaxed">{feedback}</p>
  </div>
);

const ResultView: React.FC<{ result: AssessmentResult; topic: Topic; onRetry: () => void }> = ({ result, topic, onRetry }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4">
      <div className="bg-indigo-600 text-white rounded-[40px] p-10 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-indigo-200">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            {[1,2,3,4,5].map(i => <Star key={i} size={16} className="fill-indigo-300 text-indigo-300"/>)}
          </div>
          <h2 className="text-4xl md:text-5xl font-black">Band {result.overallBand.toFixed(1)}</h2>
          <p className="text-indigo-100 font-medium max-w-md">Great attempt on the topic <span className="text-white">"{topic.title}"</span>. Here's your breakdown.</p>
        </div>
        <button onClick={onRetry} className="bg-white text-indigo-600 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-50 transition-all shadow-lg">
          <RotateCcw size={20}/> New Practice
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800"><Quote className="text-indigo-600"/> Transcript</h3>
            <div className="text-slate-600 text-lg leading-relaxed italic bg-slate-50 p-6 rounded-2xl border-l-4 border-indigo-200">
              "{result.transcript}"
            </div>
          </div>
          <div className="bg-slate-900 text-white p-8 rounded-[32px] space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-2"><CheckCircle className="text-emerald-400"/> Examiner Suggestions</h3>
            <ul className="space-y-3">
              {result.generalSuggestions.map((s, i) => (
                <li key={i} className="flex gap-3 text-slate-400">
                  <span className="text-indigo-500 font-bold">0{i+1}.</span> {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ScoreCard label="Fluency" score={result.fluency.score} feedback={result.fluency.feedback}/>
          <ScoreCard label="Lexical" score={result.lexical.score} feedback={result.lexical.feedback}/>
          <ScoreCard label="Grammar" score={result.grammar.score} feedback={result.grammar.feedback}/>
          <ScoreCard label="Pronunciation" score={result.pronunciation.score} feedback={result.pronunciation.feedback}/>
        </div>
      </div>
    </div>
  );
};

export default ResultView;
