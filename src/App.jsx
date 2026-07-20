import { useState } from 'react';
import './App.css';

function App() {
  const [text, setText] = useState('');

  // Stage 2 Challenge: Word Counter Logic
  // 1. Trim leading and trailing spaces.
  // 2. If the string is empty, word count is 0.
  // 3. Split by any sequence of whitespace characters (\s+).
  const trimmedText = text.trim();
  const wordCount = trimmedText === '' ? 0 : trimmedText.split(/\s+/).length;

  return (
    <div className="counter-page">
      <h1>Character & Word Counter</h1>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your text here..."
      />
      <div className="result-container">
        {/* Stage 1 Output */}
        <p>Character Count: {text.length}</p>
        
        {/* Stage 2 Output */}
        <p>Word Count: {wordCount}</p>
      </div>
    </div>
  );
}

export default App;