import React, { useState, useEffect, useRef } from 'react';
import { Topic } from '../types';
import { Mic, Square, X, Clock } from 'lucide-react';

interface Props {
  topic: Topic;
  onComplete: (blob: Blob) => void;
  onCancel: () => void;
}

const Recorder: React.FC<Props> = ({ topic, onComplete, onCancel }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => setSeconds(s => s + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];
      
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      
      recorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/webm' });
        onComplete(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Cannot access microphone:", err);
      alert("无法访问麦克风，请检查浏览器权限。");
    }
  };

  const stop = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-[40px] p-12 shadow-2xl shadow-indigo-100 border border-slate-100 max-w-2xl mx-auto text-center animate-in zoom-in-95 duration-300">
      <div className="flex justify-between items-center mb-10">
        <span className="bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <Clock size={14}/> {topic.category}
        </span>
        <button onClick={onCancel} className="text-slate-300 hover:text-indigo-600 transition-colors">
          <X size={24}/>
        </button>
      </div>
      
      <div className="space-y-4 mb-12">
        <h2 className="text-2xl font-bold text-slate-800 leading-tight">正在练习：{topic.title}</h2>
        <p className="text-slate-500 italic text-lg leading-relaxed">"{topic.question}"</p>
      </div>

      <div className="relative mb-8 inline-block">
        {isRecording && (
          <div className="absolute inset-0 bg-red-100 rounded-full recording-pulse -z-10 scale-150"></div>
        )}
        <button 
          onClick={isRecording ? stop : start}
          className={`w-32 h-32 rounded-full flex items-center justify-center transition-all shadow-xl active:scale-95 ${
            isRecording ? 'bg-red-500 hover:bg-red-600 shadow-red-200' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'
          }`}
        >
          {isRecording ? (
            <Square className="text-white fill-current" size={32}/>
          ) : (
            <Mic className="text-white fill-current" size={40}/>
          )}
        </button>
      </div>

      <div className="space-y-2">
        <p className={`text-6xl font-mono font-black tracking-tighter ${isRecording ? 'text-red-500' : 'text-slate-200'}`}>
          {formatTime(seconds)}
        </p>
        <p className="text-slate-400 font-bold uppercase tracking-widest text-sm">
          {isRecording ? '点击红色按钮结束录音' : '点击麦克风开始回答'}
        </p>
      </div>
    </div>
  );
};

export default Recorder;