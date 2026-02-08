import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const Preview = ({ content }) => {
  return (
    <div className="flex flex-col h-full bg-gray-50 dark:bg-gray-900/50 transition-colors duration-200 border-l border-gray-200 dark:border-gray-800">
      <div className="px-4 py-2 text-sm font-semibold text-gray-500/80 dark:text-gray-400/80 uppercase tracking-wider bg-gray-50/50 dark:bg-gray-900/50 border-b border-gray-100 dark:border-gray-800 backdrop-blur-sm z-10">
        Preview
      </div>
      <div className="flex-1 overflow-auto custom-scrollbar p-8">
        <div className="prose prose-slate dark:prose-invert max-w-none prose-headings:font-semibold prose-a:text-blue-600 dark:prose-a:text-blue-400 hover:prose-a:text-blue-500 prose-img:rounded-lg">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
             {content || '*No content to preview*'}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default Preview;
