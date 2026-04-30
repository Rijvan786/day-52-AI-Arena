import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { Trophy } from 'lucide-react';
import 'highlight.js/styles/github-dark.css';

export default function ArenaResponse({ judgeData, solution1, solution2 }) {
  return (
    <div className="w-full mb-10 pr-12">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Dual Solutions */}
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
          
          {/* Solution A */}
          <div className="p-6 bg-slate-50/50">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full tracking-wide">
                SOLUTION A
              </span>
            </div>
            <div className="prose prose-slate prose-sm max-w-none text-slate-700 overflow-x-auto">
              <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
                {solution1}
              </ReactMarkdown>
            </div>
          </div>

          {/* Solution B */}
          <div className="p-6 bg-slate-50/50">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full tracking-wide">
                SOLUTION B
              </span>
            </div>
            <div className="prose prose-slate prose-sm max-w-none text-slate-700 overflow-x-auto">
              <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
                {solution2}
              </ReactMarkdown>
            </div>
          </div>
        </div>

        {/* Judge's Verdict */}
        <div className="bg-amber-50 border-t border-amber-200 p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
              <Trophy size={20} className="text-amber-600" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <h3 className="font-semibold text-amber-900 text-lg">Judge's Verdict</h3>
                
                {/* Winner Badge */}
                {judgeData.solution_1_score > judgeData.solution_2_score ? (
                  <span className="px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded shadow-sm uppercase tracking-wider">
                    Winner: Solution A
                  </span>
                ) : judgeData.solution_1_score < judgeData.solution_2_score ? (
                  <span className="px-3 py-1 bg-purple-500 text-white text-xs font-bold rounded shadow-sm uppercase tracking-wider">
                    Winner: Solution B
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-slate-500 text-white text-xs font-bold rounded shadow-sm uppercase tracking-wider">
                    Tie
                  </span>
                )}
              </div>

              {/* Scores and Reasoning */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Solution A Evaluation */}
                <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-400"></div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-amber-900/60 uppercase tracking-wider">Solution A Score</span>
                    <span className="text-sm font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                      {judgeData.solution_1_score}/10
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {judgeData.solution_1_reasoning}
                  </p>
                </div>

                {/* Solution B Evaluation */}
                <div className="bg-white p-4 rounded-xl border border-amber-200 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-purple-400"></div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-amber-900/60 uppercase tracking-wider">Solution B Score</span>
                    <span className="text-sm font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                      {judgeData.solution_2_score}/10
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {judgeData.solution_2_reasoning}
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
