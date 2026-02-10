
import React from 'react';
import { Topic } from '../types';
import { ArrowRight } from 'lucide-react';

interface Props {
  topics: Topic[];
  onSelect: (topic: Topic) => void;
}

const TopicSelector: React.FC<Props> = ({ topics, onSelect }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {topics.map((topic) => (
        <button
          key={topic.id}
          onClick={() => onSelect(topic)}
          className="group bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 transition-all text-left flex flex-col gap-4"
        >
          <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full w-fit ${
            topic.category === 'Part 1' ? 'bg-emerald-50 text-emerald-600' : 
            topic.category === 'Part 2' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
          }`}>
            {topic.category}
          </span>
          <div>
            <h4 className="font-bold text-slate-800 text-lg mb-1">{topic.title}</h4>
            <p className="text-slate-400 text-sm line-clamp-2">{topic.question}</p>
          </div>
          <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between text-indigo-600 font-bold text-sm">
            Start Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform"/>
          </div>
        </button>
      ))}
    </div>
  );
};

export default TopicSelector;
