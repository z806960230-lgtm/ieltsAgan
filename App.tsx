
import React, { useState } from 'react';
import { AppMode, Topic, AssessmentResult } from './types';
import { evaluateSpeech } from './services/geminiService';
import { Award, BookOpen, Loader2, ChevronLeft, Mic, Sparkles } from 'lucide-react';
import TopicSelector from './components/TopicSelector';
import Recorder from './components/Recorder';
import ResultView from './components/ResultView';

const PRESET_TOPICS: Topic[] = [
  { id: '1', category: 'Part 1', title: 'Hometown', question: 'Please describe your hometown. What do you like most about it?' },
  { id: '2', category: 'Part 2', title: 'An Important Event', question: 'Describe an important event in your life that you celebrated. You should say: what the event was, when it happened, who was there, and explain why it was important to you.' },
  { id: '3', category: 'Part 3', title: 'Society & Change', question: 'How have celebrations changed in your country over the last few decades?' }
];

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [customQuestion, setCustomQuestion] = useState('');
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStart = (topic: Topic) => {
    setError(null);
    setSelectedTopic(topic);
    setMode(AppMode.RECORDING);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuestion.trim()) return;
    handleStart({
      id: Date.now().toString(),
      category: 'Part 2',
      title: 'Custom Topic',
      question: customQuestion,
      isCustom: true
    });
  };

  const onRecordingComplete = async (audioBlob: Blob) => {
    setMode(AppMode.EVALUATING);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        try {
          const base64Audio = (reader.result as string).split(',')[1];
          const evaluation = await evaluateSpeech(base64Audio, selectedTopic!.question);
          setResult(evaluation);
          setMode(AppMode.RESULT);
        } catch (err: any) {
          setError(err.message || "评分过程中发生错误。");
          setMode(AppMode.HOME);
        }
      };
      reader.readAsDataURL(audioBlob);
    } catch (err: any) {
      setError(err.message || "无法处理音频录音。");
      setMode(AppMode.HOME);
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <nav className="glass-effect sticky top-0 z-50 border-b border-slate-200 py-4 px-6">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setMode(AppMode.HOME)}>
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
              <Award className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">IELTS Genius</h1>
          </div>
          {mode !== AppMode.HOME && (
            <button onClick={() => setMode(AppMode.HOME)} className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-semibold transition-colors">
              <ChevronLeft size={18} /> 返回主页
            </button>
          )}
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 mt-12">
        {mode === AppMode.HOME && (
          <div className="space-y-12 animate-in fade-in duration-500">
            <header className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold mb-4 uppercase tracking-wider">
                <Sparkles size={14}/> Powered by Gemini 3.0
              </div>
              <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight leading-tight">
                随时随地，开启<br/>
                专业的 <span className="text-indigo-600 underline decoration-indigo-200 decoration-4">雅思口语评分</span>
              </h2>
              <p className="text-slate-500 text-lg leading-relaxed">自定义话题或选择官方题库，通过 AI 获取详细的 Band Score 评分报告。</p>
            </header>

            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 font-medium flex items-center gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                {error}
              </div>
            )}

            <section>
              <div className="flex items-center gap-2 mb-6 text-slate-900 font-bold">
                <BookOpen className="text-indigo-600" size={20} />
                <h3>标准题库</h3>
              </div>
              <TopicSelector topics={PRESET_TOPICS} onSelect={handleStart} />
            </section>

            <section className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/50 rounded-full -mr-16 -mt-16 blur-3xl"></div>
              <div className="flex flex-col md:flex-row gap-6 items-center relative z-10">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-1">自定义题目练习</h3>
                  <p className="text-slate-500 text-sm">输入你想练习的任何口语问题。</p>
                </div>
                <form onSubmit={handleCustomSubmit} className="flex-[2] flex gap-2 w-full">
                  <input 
                    type="text" 
                    placeholder="输入题目内容..." 
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3.5 outline-none focus:ring-4 ring-indigo-500/10 transition-all font-medium"
                    value={customQuestion}
                    onChange={(e) => setCustomQuestion(e.target.value)}
                  />
                  <button type="submit" className="bg-slate-900 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-slate-800 transition-all hover:scale-[1.02] active:scale-[0.98]">
                    开始
                  </button>
                </form>
              </div>
            </section>
          </div>
        )}

        {mode === AppMode.RECORDING && selectedTopic && (
          <Recorder topic={selectedTopic} onComplete={onRecordingComplete} onCancel={() => setMode(AppMode.HOME)} />
        )}

        {mode === AppMode.EVALUATING && (
          <div className="flex flex-col items-center justify-center py-24 text-center space-y-8 animate-in zoom-in-95 duration-300">
            <div className="relative">
              <div className="w-32 h-32 border-8 border-slate-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <Mic className="absolute inset-0 m-auto text-indigo-600 animate-pulse" size={40} />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">AI 考官正在仔细分析你的回答...</h2>
              <p className="text-slate-400 font-medium">评估流利度、词汇、语法及发音。</p>
            </div>
          </div>
        )}

        {mode === AppMode.RESULT && result && selectedTopic && (
          <ResultView result={result} topic={selectedTopic} onRetry={() => setMode(AppMode.HOME)} />
        )}
      </main>
    </div>
  );
};

export default App;
