import React from 'react';
import { Bold, Italic, List, ListOrdered, Code, Quote, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';

const Toolbar = ({ onInsert }) => {
  const tools = [
    { icon: Bold, label: 'Bold', action: () => onInsert('**', '**') },
    { icon: Italic, label: 'Italic', action: () => onInsert('*', '*') },
    { icon: Code, label: 'Code', action: () => onInsert('`', '`') },
    { divider: true },
    { icon: List, label: 'Bullet List', action: () => onInsert('- ', '') },
    { icon: ListOrdered, label: 'Ordered List', action: () => onInsert('1. ', '') },
    { icon: Quote, label: 'Quote', action: () => onInsert('> ', '') },
    { divider: true },
    { icon: LinkIcon, label: 'Link', action: () => onInsert('[', '](url)') },
    { icon: ImageIcon, label: 'Image', action: () => onInsert('![alt text](', ')  ') },
  ];

  return (
    <div className="flex items-center gap-1 px-4 py-2 border-b border-gray-100 dark:border-gray-800 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-sm overflow-x-auto custom-scrollbar">
      {tools.map((tool, index) => (
        tool.divider ? (
          <div key={index} className="w-px h-5 bg-gray-300 dark:bg-gray-700 mx-1 flex-shrink-0" />
        ) : (
          <button
            key={index}
            onClick={tool.action}
            className="p-1.5 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
            title={tool.label}
          >
            <tool.icon size={16} />
          </button>
        )
      ))}
    </div>
  );
};

export default Toolbar;
