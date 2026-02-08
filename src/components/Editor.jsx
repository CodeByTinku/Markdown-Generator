import React, { useRef } from 'react';
import Toolbar from './Toolbar';

const Editor = ({ value, onChange }) => {
  const textareaRef = useRef(null);

  const handleInsert = (prefix, suffix) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const before = text.substring(0, start);
    const selection = text.substring(start, end);
    const after = text.substring(end);

    const newText = before + prefix + selection + suffix + after;
    
    onChange(newText);
    
    // Restore focus and cursor position
    setTimeout(() => {
      textarea.focus();
      if (selection.length === 0) {
        // If no text selected, place cursor between tags
        const newCursorPos = start + prefix.length;
        textarea.setSelectionRange(newCursorPos, newCursorPos);
      } else {
        // If text selected, place cursor after the suffix
        const newCursorPos = start + prefix.length + selection.length + suffix.length;
        textarea.setSelectionRange(newCursorPos, newCursorPos);
      }
    }, 0);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-950 transition-colors duration-200">
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50 backdrop-blur-sm z-10">
        <span className="text-sm font-semibold text-gray-500/80 dark:text-gray-400/80 uppercase tracking-wider">Editor</span>
      </div>
      <Toolbar onInsert={handleInsert} />
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 w-full p-6 resize-none bg-transparent text-gray-800 dark:text-gray-200 focus:outline-none custom-scrollbar font-mono text-sm leading-relaxed"
        placeholder="# Start writing markdown here..."
        spellCheck="false"
      />
    </div>
  );
};

export default Editor;
