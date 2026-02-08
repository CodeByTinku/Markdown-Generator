import React, { useState } from 'react';
import Header from './components/Header';
import Editor from './components/Editor';
import Preview from './components/Preview';
import { saveAs } from 'file-saver';

function App() {
  const [content, setContent] = useState('# Welcome to Markdown Generator\n\nStart typing to see the magic happen!');

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    saveAs(blob, 'markdown-export.md');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    // Ideally show a toast here
  };

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-white dark:bg-gray-950">
      <Header onDownload={handleDownload} onCopy={handleCopy} />
      
      <main className="flex-1 flex overflow-hidden">
        <div className="w-1/2 h-full">
          <Editor value={content} onChange={setContent} />
        </div>
        <div className="w-1/2 h-full">
          <Preview content={content} />
        </div>
      </main>
    </div>
  );
}

export default App;
