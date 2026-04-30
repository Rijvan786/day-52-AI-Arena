import React from 'react';
import { User } from 'lucide-react';

export default function UserMessage({ text }) {
  return (
    <div className="w-full flex justify-end mb-6 pl-12">
      <div className="flex items-end gap-3 max-w-[85%]">
        <div className="bg-indigo-600 text-white px-5 py-3.5 rounded-2xl rounded-tr-sm shadow-sm leading-relaxed text-[15px]">
          {text}
        </div>
        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center shrink-0 mb-1">
          <User size={16} className="text-slate-500" />
        </div>
      </div>
    </div>
  );
}
